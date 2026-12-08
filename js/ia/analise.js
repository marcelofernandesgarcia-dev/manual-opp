/**
 * PORTAL OPP - ANÁLISE DE PERGUNTA ESCRITA (Entrada 2)
 * Formulário com pergunta, tela de origem (preenchida pelo endereço
 * ?origem=) e categoria opcional. Resposta em blocos, montada por
 * js/ia/motor.js só com trechos do manual. Nada é gravado nem enviado.
 */
(function () {
  'use strict';

  const PREFIXO = '../../';

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  function bloco(titulo, classeExtra) {
    const s = el('section', `ia-bloco${classeExtra ? ` ${classeExtra}` : ''}`);
    s.appendChild(el('h3', 'mb-2', titulo));
    return s;
  }

  function linkManual(fonte, texto) {
    const a = el('a', 'small', texto || 'Ver no manual');
    a.href = PREFIXO + fonte.link;
    return a;
  }

  function iniciar() {
    const form = document.getElementById('formAnalise');
    if (!form) return;
    const resultado = document.getElementById('resultadoAnalise');
    const motor = window.MotorIAOPP;
    const base = window.BASE_IA_OPP;

    if (!motor || !base) {
      resultado.innerHTML = '';
      const p = el('p', 'alert alert-warning', 'A análise não carregou. Verifique a conexão e recarregue a página. As trilhas do simulador continuam disponíveis.');
      p.setAttribute('role', 'alert');
      resultado.appendChild(p);
      form.querySelector('button[type=submit]').disabled = true;
      return;
    }

    const campo = document.getElementById('perguntaAnalise');
    const erro = document.getElementById('erroPergunta');
    const contador = document.getElementById('contadorPergunta');
    const selOrigem = document.getElementById('origemAnalise');
    const selCategoria = document.getElementById('categoriaAnalise');
    const max = motor.PARAMETROS.tamanhoMaximoPergunta;
    campo.maxLength = max;
    document.getElementById('maximoPergunta').textContent = max;

    // Opções de origem: índice e cada trilha; a origem do endereço vem selecionada.
    const origemUrl = new URLSearchParams(window.location.search).get('origem');
    const opcoes = [['', 'Não informada'], ['index.html', 'Índice de tarefas']];
    Object.entries(base.trilhas).forEach(([k, t]) => opcoes.push([`opp_emissao.html?tipo=${k}`, `Simulador - ${t.titulo}`]));
    if (origemUrl && !opcoes.some(([v]) => v === origemUrl)) {
      const d = motor.descreverOrigem(origemUrl, base);
      opcoes.push([origemUrl, d ? d.descricao : origemUrl]);
    }
    opcoes.forEach(([v, rotulo]) => {
      const o = el('option', '', rotulo);
      o.value = v;
      if (origemUrl !== null && v === origemUrl) o.selected = true;
      selOrigem.appendChild(o);
    });

    campo.addEventListener('input', () => {
      contador.textContent = campo.value.length;
      if (erro.textContent) {
        erro.textContent = '';
        campo.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const a = motor.analisarPergunta(campo.value, base, { origem: selOrigem.value, categoria: selCategoria.value });
      if (a.status === 'invalida') {
        erro.textContent = a.mensagem;
        campo.setAttribute('aria-invalid', 'true');
        campo.focus();
        return;
      }
      mostrar(a);
    });

    function mostrar(a) {
      resultado.innerHTML = '';
      const titulo = el('h2', 'h5 fw-bold text-primary mb-2', 'Resultado da análise');
      titulo.tabIndex = -1;
      resultado.appendChild(titulo);

      const aviso = el('p', 'ia-aviso small');
      aviso.innerHTML = '<strong>Resposta automática (modo demonstração, sem IA generativa).</strong> Confira no manual antes de agir.';
      resultado.appendChild(aviso);

      const rotulos = { alta: 'Confiança alta', media: 'Confiança média', nao_localizado: 'Não localizado no manual' };
      const conf = el('p', 'mb-3');
      conf.appendChild(el('span', `ia-confianca ia-confianca-${a.confianca.nivel}`, rotulos[a.confianca.nivel]));
      conf.appendChild(el('span', 'small text-muted ms-2', a.confianca.motivo));
      resultado.appendChild(conf);

      const b1 = bloco('1. Entendimento da pergunta');
      const ul = el('ul', 'mb-0 small');
      [['Assunto', a.entendimento.resumo], ['Tela de origem', a.entendimento.origem], ['Categoria', a.entendimento.categoria]]
        .forEach(([k, v]) => { const li = el('li'); li.appendChild(el('strong', '', `${k}: `)); li.appendChild(document.createTextNode(v)); ul.appendChild(li); });
      b1.appendChild(ul);
      resultado.appendChild(b1);

      if (a.status === 'nao_localizado') {
        const b = bloco('2. Resposta conforme o manual da OPP', 'ia-bloco-nao-localizado');
        b.appendChild(el('p', 'mb-1 fw-semibold', a.mensagem));
        b.appendChild(el('p', 'mb-0', a.encaminhamento));
        resultado.appendChild(b);
        const f = bloco('3. Fundamento');
        const p = el('p', 'mb-0 small', `${a.fundamentos[0].rotulo}. `);
        p.appendChild(linkManual(a.fundamentos[0], 'Ver lâmina de atendimento'));
        f.appendChild(p);
        resultado.appendChild(f);
      } else {
        const b2 = bloco('2. Resposta conforme o manual da OPP');
        a.resposta.forEach((frase) => b2.appendChild(el('p', 'mb-1', frase)));
        resultado.appendChild(b2);

        const b3 = bloco('3. Fundamento (lâmina e trecho do manual)');
        a.fundamentos.forEach((f) => {
          const d = el('div', 'mb-2');
          d.appendChild(el('p', 'mb-0 small fw-semibold', f.rotulo + (f.tela ? ` - tela: ${f.tela}` : '')));
          d.appendChild(el('blockquote', 'ia-citacao small mb-1', f.trecho));
          d.appendChild(linkManual(f));
          b3.appendChild(d);
        });
        resultado.appendChild(b3);

        const b4 = bloco('4. Pré-requisitos');
        const ulp = el('ul', 'mb-0 small');
        a.prerequisitos.forEach((p) => {
          const li = el('li', '', `${p.texto} (${p.rotulo}) `);
          li.appendChild(linkManual(p, 'ver'));
          ulp.appendChild(li);
        });
        if (!a.prerequisitos.length) ulp.appendChild(el('li', '', 'O manual não lista pré-requisito específico para este assunto.'));
        b4.appendChild(ulp);
        resultado.appendChild(b4);

        const b5 = bloco('5. Próximo passo');
        if (a.proximoPasso) {
          const p = el('p', 'mb-0', `${a.proximoPasso.texto} `);
          p.appendChild(linkManual(a.proximoPasso, 'Abrir no simulador'));
          b5.appendChild(p);
        } else {
          b5.appendChild(el('p', 'mb-0', 'O trecho citado não corresponde a um passo do simulador. Consulte a lâmina indicada no fundamento.'));
        }
        resultado.appendChild(b5);
      }

      const b6 = bloco(a.status === 'nao_localizado' ? '4. Limitações' : '6. Limitações');
      const ull = el('ul', 'mb-0 small');
      a.limitacoes.forEach((l) => ull.appendChild(el('li', '', l)));
      b6.appendChild(ull);
      resultado.appendChild(b6);

      titulo.focus();
    }
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
