/**
 * ==========================================================================
 * PORTAL OPP - MOTOR DO ASSISTENTE (MODO DEMONSTRAÇÃO, SEM IA GENERATIVA)
 *
 * Funções puras, sem dependência de navegador: validam a pergunta, buscam
 * na base de conhecimento (ia/base-conhecimento.js) e montam respostas
 * SOMENTE com trechos do manual, sempre com a fonte (lâmina e tela).
 * Quando a busca não encontra base suficiente, a resposta é "não localizei
 * essa informação no manual", com o canal oficial de atendimento.
 *
 * Na Fase 2b, um provedor de IA poderá redigir o texto a partir destes
 * mesmos trechos; este motor continua como modo de contingência.
 * Testes: tests/ia.test.mjs (node --test)
 * ==========================================================================
 */
(function (raiz) {
  'use strict';

  // --- Parâmetros (ajustáveis sem mexer na lógica) -------------------------
  const PARAMETROS = {
    tamanhoMaximoPergunta: 500,
    tamanhoMinimoPergunta: 3,
    tamanhoRadical: 5,          // prefixo usado como radical das palavras
    coberturaMinima: 0.5,       // fração dos termos da pergunta presentes no trecho
    coberturaAlta: 0.8,
    pontuacaoMinima: 1.5,
    maximoFundamentos: 3,
    maximoFrasesResposta: 2,
    bonusCategoria: 1.3,
    bonusOrigem: 1.2,
    bonusTela: 1.1,             // desempate: trecho que abre uma tela do simulador
  };

  const PALAVRAS_VAZIAS = new Set(('a o as os um uma uns umas de da do das dos e em no na nos nas por para pra ' +
    'com sem que se ao aos ou como qual quais quando onde porque por que eu meu minha voce voces ele ela isso ' +
    'esse essa este esta estou ser ter tem foi vai fazer faco faz posso pode preciso devo deve sobre ja ainda ' +
    'mais muito nao sim me te lhe the e ate apos entre sua seu suas seus la aqui depois agora entao alguem ' +
    'consigo consegue gostaria quero saber dizer ola oi bom dia tarde noite obrigado obrigada').split(' '));

  // Termos que aparecem em quase toda a base: não contam para decidir se a
  // pergunta foi respondida (evita "achar" resposta só por citar "OPP").
  const TERMOS_GENERICOS = new Set(['opp', 'ordem', 'ordens', 'pagamento', 'pagamentos', 'parceria', 'parcerias',
    'transferegov', 'transferegov.br', 'br', 'sistema', 'gov']);

  // Sinônimos e abreviações frequentes: acrescentam termos à busca.
  const SINONIMOS = {
    od: 'ordenador despesas', gf: 'gestor financeiro', ordenador: 'ordenador despesas',
    apagar: 'excluir excluida', deletar: 'excluir excluida', remover: 'excluir', exclusao: 'excluir excluida',
    boleto: 'boleto codigo barras', pix: 'pix agencia conta', login: 'entrar gov.br',
    entrar: 'entrar login', acessar: 'entrar login acesse', acesso: 'login entrar',
    horario: 'horario 20h 07h00 19h30', prazo: '20h horario dia', hora: 'horario 20h',
    recusada: 'recusada expirada tempo rejeitada', expirou: 'expirada tempo', rejeitada: 'rejeitada refeita',
    banco: 'banco bancario instituicao bancaria', lote: 'codigo lote', perfil: 'perfil perfis',
    quem: 'perfil perfis', nivel: 'nivel ouro', ouro: 'ouro gov.br', senha: 'senha entrar',
    anexo: 'anexe documentacao nota fiscal', nota: 'nota fiscal anexe', situacao: 'situacao situacoes',
    status: 'situacao situacoes', duvida: 'duvidas atendimento', atendimento: 'atendimento chamado central',
    poupanca: 'poupanca conta regularizada', juros: 'acrescimo vencimento', vencido: 'vencimento acrescimo',
  };

  const PADROES_PESSOAIS = [
    { nome: 'CPF', re: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/ },
    { nome: 'CNPJ', re: /\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/ },
    { nome: 'e-mail', re: /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/ },
    { nome: 'telefone', re: /\(?\b[1-9]{2}\)?\s?9?\d{4}-?\d{4}\b/ },
  ];

  const PEDIDOS_DE_SEQUENCIA = /\b(e depois|depois disso|proximo passo|passo seguinte|e agora|e em seguida|o que vem depois)\b/;

  // --- Texto ----------------------------------------------------------------
  function normalizar(texto) {
    return String(texto || '')
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9.\s]/g, ' ')
      .replace(/\.(?=\s|$)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function radical(palavra) {
    return palavra.length > PARAMETROS.tamanhoRadical ? palavra.slice(0, PARAMETROS.tamanhoRadical) : palavra;
  }

  function palavras(texto) {
    return normalizar(texto).split(' ').filter((p) => p.length >= 2 && !PALAVRAS_VAZIAS.has(p));
  }

  function radicais(texto) {
    return palavras(texto).map(radical);
  }

  function expandirPergunta(texto) {
    const base = palavras(texto);
    const extras = [];
    base.forEach((p) => { if (SINONIMOS[p]) extras.push(...SINONIMOS[p].split(' ')); });
    return { originais: base, todas: base.concat(extras) };
  }

  // --- Validação da pergunta (barreira no cliente; o proxy repetirá) --------
  function validarPergunta(texto) {
    const t = String(texto || '').trim();
    if (t.length < PARAMETROS.tamanhoMinimoPergunta) {
      return { ok: false, motivo: 'vazia', mensagem: 'Escreva a sua pergunta sobre a OPP.' };
    }
    if (t.length > PARAMETROS.tamanhoMaximoPergunta) {
      return { ok: false, motivo: 'longa',
        mensagem: `A pergunta tem ${t.length} caracteres. Resuma em até ${PARAMETROS.tamanhoMaximoPergunta} caracteres.` };
    }
    const achado = PADROES_PESSOAIS.find((p) => p.re.test(t));
    if (achado) {
      return { ok: false, motivo: 'dado_pessoal',
        mensagem: `A pergunta parece conter ${achado.nome}. Retire dados pessoais (CPF, CNPJ, e-mail, telefone, nomes) e envie de novo. Eles não são necessários para responder.` };
    }
    return { ok: true, texto: t };
  }

  // --- Índice e busca (BM25 simples) -----------------------------------------
  const cacheIndice = new WeakMap();

  function indexar(base) {
    if (cacheIndice.has(base)) return cacheIndice.get(base);
    const docs = base.trechos.map((t) => {
      const termos = radicais(`${t.secao} ${t.texto}`);
      const freq = new Map();
      termos.forEach((r) => freq.set(r, (freq.get(r) || 0) + 1));
      return { trecho: t, freq, tamanho: termos.length };
    });
    const df = new Map();
    docs.forEach((d) => d.freq.forEach((_, r) => df.set(r, (df.get(r) || 0) + 1)));
    const media = docs.reduce((s, d) => s + d.tamanho, 0) / Math.max(docs.length, 1);
    const indice = { docs, df, media, total: docs.length };
    cacheIndice.set(base, indice);
    return indice;
  }

  function buscar(pergunta, base, opcoes = {}) {
    const indice = indexar(base);
    const { originais, todas } = expandirPergunta(pergunta);
    const consulta = [...new Set(todas.map(radical))];
    const relevantes = [...new Set(originais.filter((p) => !TERMOS_GENERICOS.has(p)).map(radical))];
    const k1 = 1.2;
    const b = 0.75;

    const resultados = indice.docs.map((d) => {
      let pontuacao = 0;
      consulta.forEach((r) => {
        const f = d.freq.get(r);
        if (!f) return;
        const n = indice.df.get(r) || 0;
        const idf = Math.log(1 + (indice.total - n + 0.5) / (n + 0.5));
        pontuacao += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.tamanho / indice.media));
      });
      if (pontuacao > 0 && opcoes.categoria && d.trecho.categorias.includes(opcoes.categoria)) {
        pontuacao *= PARAMETROS.bonusCategoria;
      }
      if (pontuacao > 0 && opcoes.tipoOrigem && d.trecho.telas.some((t) => t.tipo === opcoes.tipoOrigem)) {
        pontuacao *= PARAMETROS.bonusOrigem;
      }
      if (pontuacao > 0 && d.trecho.telas.length) {
        pontuacao *= PARAMETROS.bonusTela;
      }
      // Cobertura: termos da pergunta (ou um sinônimo deles) presentes no trecho.
      const encontrados = relevantes.filter((r) => d.freq.has(r) || sinonimosPresentes(r, originais, d.freq));
      const cobertura = relevantes.length ? encontrados.length / relevantes.length : 0;
      return { trecho: d.trecho, pontuacao, cobertura, termos: encontrados };
    }).filter((r) => r.pontuacao > 0);

    resultados.sort((x, y) => (y.cobertura - x.cobertura) || (y.pontuacao - x.pontuacao));
    return { resultados, relevantes };
  }

  function sinonimosPresentes(rad, originais, freq) {
    const palavra = originais.find((p) => radical(p) === rad);
    const extra = palavra && SINONIMOS[palavra];
    return Boolean(extra) && extra.split(' ').some((s) => freq.has(radical(s)));
  }

  function avaliar(busca) {
    const melhor = busca.resultados[0];
    if (!busca.relevantes.length) return { localizado: false, motivo: 'vaga' };
    if (!melhor || melhor.pontuacao < PARAMETROS.pontuacaoMinima || melhor.cobertura < PARAMETROS.coberturaMinima) {
      return { localizado: false, motivo: 'sem_base' };
    }
    const nivel = melhor.cobertura >= PARAMETROS.coberturaAlta ? 'alta' : 'media';
    return { localizado: true, nivel, melhor };
  }

  // --- Montagem das respostas ------------------------------------------------
  // Cada linha da base é uma caixa de texto da lâmina; dentro dela, separa as frases.
  function frases(texto) {
    return String(texto).split('\n')
      .flatMap((linha) => linha.replace(/^ATENÇÃO\s+/, '').split(/(?<=[.;!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ(“"0-9])/))
      .map((f) => f.trim())
      .filter(Boolean);
  }

  function melhoresFrases(texto, termos, maximo) {
    const lista = frases(texto);
    // Frases curtas (títulos da lâmina) perdem para frases com conteúdo.
    const pont = lista.map((f, i) => {
      const r = new Set(radicais(f));
      const curta = f.split(' ').length < 5;
      return { f, i, p: termos.filter((t) => r.has(t)).length - (curta ? 1 : 0) };
    });
    // A frase mais relevante vem primeiro.
    return pont.sort((a, b) => (b.p - a.p) || (a.i - b.i)).slice(0, maximo).map((e) => e.f);
  }

  function fonteDoTrecho(trecho) {
    const tela = trecho.telas[0];
    return {
      rotulo: `Lâmina ${trecho.lamina} - ${trecho.secao}`,
      lamina: trecho.lamina,
      imagem: trecho.imagem,
      link: tela ? tela.link : trecho.imagem,
      tela: tela ? `${tela.titulo} (passo ${tela.passo} da trilha ${tela.tipo})` : null,
    };
  }

  function naoLocalizado(base, motivo) {
    const a = base.atendimento;
    return {
      tipo: 'nao_localizado',
      motivo,
      texto: motivo === 'vaga'
        ? 'Não localizei essa informação no manual. Descreva o que você quer fazer na OPP (por exemplo: "como excluir uma OPP incluída").'
        : 'Não localizei essa informação no manual da OPP.',
      encaminhamento: `Se a dúvida continuar, fale com o atendimento do Transferegov.br: ${a.telefone} (${a.horario}) ou ${a.portal}.`,
      atendimento: a,
      fonte: fonteDoTrecho(base.trechos.find((t) => t.id === a.trecho)),
    };
  }

  function proximoPassoDe(trecho, base) {
    const tela = trecho.telas[0];
    if (!tela) return null;
    const trilha = base.trilhas[tela.tipo];
    if (!trilha) return null;
    if (tela.passo < trilha.passos.length) {
      return { texto: `Passo ${tela.passo + 1} da trilha "${trilha.titulo}": ${trilha.passos[tela.passo]}.`,
        link: `opp_emissao.html?tipo=${tela.tipo}&passo=${tela.passo + 1}` };
    }
    return { texto: `Este é o último passo da trilha "${trilha.titulo}". Pratique a trilha completa no simulador.`,
      link: `opp_emissao.html?tipo=${tela.tipo}` };
  }

  /**
   * Entrada 1 - assistente (chat). Resposta curta + "ver no manual".
   * contexto: { ultimoTrecho } da resposta anterior (mantido só na sessão).
   */
  function responderAssistente(pergunta, base, contexto = {}) {
    const v = validarPergunta(pergunta);
    if (!v.ok) return { tipo: 'invalida', motivo: v.motivo, texto: v.mensagem };

    const norm = normalizar(v.texto);
    if (contexto.ultimoTrecho && PEDIDOS_DE_SEQUENCIA.test(norm)) {
      const prox = proximoPassoDe(contexto.ultimoTrecho, base);
      if (prox) {
        return { tipo: 'resposta', texto: prox.texto, confianca: 'alta', trecho: contexto.ultimoTrecho,
          fonte: { ...fonteDoTrecho(contexto.ultimoTrecho), link: prox.link } };
      }
      // Sem tela no simulador: o manual é sequencial, então segue para a lâmina seguinte.
      const seguinte = base.trechos.find((t) => t.lamina > contexto.ultimoTrecho.lamina);
      if (seguinte) {
        return { tipo: 'resposta', confianca: 'media', trecho: seguinte, fonte: fonteDoTrecho(seguinte),
          texto: `Na sequência do manual (${seguinte.secao}): ${frases(seguinte.texto).filter((f) => f.split(' ').length >= 5).slice(0, 2).join(' ')}` };
      }
    }

    let busca = buscar(v.texto, base);
    let aval = avaliar(busca);
    // Pergunta curta de continuação ("e no boleto?"): soma o assunto anterior.
    if (!aval.localizado && contexto.ultimaPergunta && busca.relevantes.length <= 2) {
      busca = buscar(`${contexto.ultimaPergunta} ${v.texto}`, base);
      aval = avaliar(busca);
    }
    if (!aval.localizado) return naoLocalizado(base, aval.motivo);

    const t = aval.melhor.trecho;
    const termos = [...new Set(expandirPergunta(v.texto).todas.map(radical))];
    return {
      tipo: 'resposta',
      texto: melhoresFrases(t.texto, termos, PARAMETROS.maximoFrasesResposta).join(' '),
      confianca: aval.nivel,
      trecho: t,
      fonte: fonteDoTrecho(t),
    };
  }

  function descreverOrigem(origem, base) {
    if (!origem) return null;
    const m = /[?&]tipo=(\w+)/.exec(origem);
    const p = /[?&]passo=(\d+)/.exec(origem);
    const trilha = m && base.trilhas[m[1]];
    if (!trilha) return { tipo: null, descricao: /index\.html|\/$/.test(origem) || origem === '' ? 'Índice de tarefas' : 'Outra página do portal' };
    const passo = p ? Number(p[1]) : null;
    const tituloPasso = passo && trilha.passos[passo - 1];
    return { tipo: m[1], descricao: `Simulador - ${trilha.titulo}${tituloPasso ? `, passo ${passo}: ${tituloPasso}` : ''}` };
  }

  /**
   * Entrada 2 - análise de pergunta escrita, em blocos estruturados.
   */
  function analisarPergunta(pergunta, base, opcoes = {}) {
    const v = validarPergunta(pergunta);
    if (!v.ok) return { status: 'invalida', motivo: v.motivo, mensagem: v.mensagem };

    const origem = descreverOrigem(opcoes.origem, base);
    const categoria = opcoes.categoria && base.prerequisitos[opcoes.categoria] ? opcoes.categoria : null;
    const busca = buscar(v.texto, base, { categoria, tipoOrigem: origem && origem.tipo });
    const aval = avaliar(busca);
    const termosLidos = expandirPergunta(v.texto).originais.filter((p) => !TERMOS_GENERICOS.has(p));

    const entendimento = {
      termos: termosLidos,
      origem: origem ? origem.descricao : 'Não informada',
      categoria: categoria || 'Não informada',
      resumo: termosLidos.length
        ? `A pergunta trata de: ${termosLidos.join(', ')}.`
        : 'A pergunta não traz termos específicos da OPP.',
    };
    const limitacoes = [
      'Modo demonstração: a resposta é montada por busca no texto do manual, sem interpretação por IA generativa.',
      'Confira sempre na lâmina e na tela indicadas antes de agir no sistema.',
      'Não substitui orientação formal nem a análise do caso concreto pela equipe responsável.',
    ];

    if (!aval.localizado) {
      const nl = naoLocalizado(base, aval.motivo);
      return { status: 'nao_localizado', entendimento, mensagem: nl.texto, encaminhamento: nl.encaminhamento,
        atendimento: nl.atendimento, fundamentos: [nl.fonte], limitacoes,
        confianca: { nivel: 'nao_localizado', motivo: 'Nenhum trecho do manual cobre os termos da pergunta.' } };
    }

    const termos = [...new Set(expandirPergunta(v.texto).todas.map(radical))];
    const corte = aval.melhor.cobertura * 0.75;
    const fundamentos = busca.resultados
      .filter((r) => r.cobertura >= Math.max(corte, PARAMETROS.coberturaMinima))
      .slice(0, PARAMETROS.maximoFundamentos)
      .map((r) => ({ ...fonteDoTrecho(r.trecho), trecho: melhoresFrases(r.trecho.texto, termos, 2).join(' ') }));

    const principal = aval.melhor.trecho;
    const catPre = categoria || principal.categorias.find((c) => base.prerequisitos[c]) || 'regras';
    const prerequisitos = (base.prerequisitos[catPre] || [])
      .map((id) => base.trechos.find((t) => t.id === id))
      .filter(Boolean)
      .map((t) => ({ texto: melhoresFrases(t.texto, radicais('necessario deve perfil ouro conta horario'), 1).join(' '),
        ...fonteDoTrecho(t) }));

    return {
      status: 'respondida',
      entendimento,
      resposta: melhoresFrases(principal.texto, termos, 3),
      fundamentos,
      prerequisitos,
      proximoPasso: proximoPassoDe(principal, base),
      limitacoes,
      confianca: {
        nivel: aval.nivel,
        motivo: aval.nivel === 'alta'
          ? 'O trecho principal contém os termos centrais da pergunta.'
          : 'O trecho principal contém parte dos termos da pergunta; confira a fonte.',
      },
    };
  }

  raiz.MotorIAOPP = {
    PARAMETROS, normalizar, validarPergunta, buscar, responderAssistente, analisarPergunta, descreverOrigem,
  };
})(typeof window !== 'undefined' ? window : globalThis);
