/**
 * PORTAL OPP - COMPONENTE DE CHAT DO ASSISTENTE (Entrada 1)
 * Usado na página ia/assistente/ e no painel flutuante (js/ia/widget.js).
 * Depende de ia/base-conhecimento.js e js/ia/motor.js.
 * A conversa fica só na memória da página: nada é gravado nem enviado.
 */
(function (raiz) {
  'use strict';

  const SUGESTOES = [
    'Como excluir uma OPP?',
    'Até que horas o Ordenador autoriza no banco?',
    'O mesmo usuário pode ser Gestor Financeiro e Ordenador?',
    'Qual o horário para operar no Transferegov.br?',
    'O que fazer com OPP recusada por tempo?',
    'Como pagar um boleto vencido?',
  ];

  let contador = 0;

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  function rotuloConfianca(nivel) {
    return { alta: 'Confiança alta', media: 'Confiança média' }[nivel] || '';
  }

  /**
   * Monta o chat dentro de `container`.
   * opcoes.raiz: caminho até a raiz do site (ex.: '../../' ou '').
   */
  function montar(container, opcoes = {}) {
    const prefixo = opcoes.raiz || '';
    const id = `iaChat${++contador}`;
    const motor = raiz.MotorIAOPP;
    const base = raiz.BASE_IA_OPP;
    container.innerHTML = '';
    container.classList.add('ia-chat');

    // Degradação: sem motor ou base, o site segue funcionando e o chat avisa.
    if (!motor || !base) {
      const erro = el('p', 'alert alert-warning mb-0',
        'O assistente não carregou. Verifique a conexão e recarregue a página. As trilhas do simulador continuam disponíveis.');
      erro.setAttribute('role', 'alert');
      container.appendChild(erro);
      return null;
    }

    const aviso = el('p', 'ia-aviso small mb-2');
    aviso.innerHTML = '<strong>Modo demonstração:</strong> as respostas são montadas só com trechos do manual da OPP, '
      + 'sem IA generativa. Confira na lâmina indicada antes de agir. <strong>Não informe dados pessoais.</strong>';
    container.appendChild(aviso);

    const log = el('div', 'ia-chat-log');
    log.setAttribute('role', 'log');
    log.setAttribute('aria-live', 'polite');
    log.setAttribute('aria-label', 'Conversa com o assistente');
    log.setAttribute('tabindex', '0');
    container.appendChild(log);

    const blocoSugestoes = el('div', 'ia-sugestoes');
    blocoSugestoes.appendChild(el('p', 'small fw-semibold mb-1', 'Perguntas frequentes:'));
    const listaSug = el('ul', 'list-unstyled d-flex flex-wrap gap-1 mb-2');
    SUGESTOES.forEach((s) => {
      const li = el('li');
      const b = el('button', 'btn btn-sm btn-outline-primary ia-sugestao', s);
      b.type = 'button';
      b.addEventListener('click', () => perguntar(s));
      li.appendChild(b);
      listaSug.appendChild(li);
    });
    blocoSugestoes.appendChild(listaSug);
    container.appendChild(blocoSugestoes);

    const form = el('form', 'ia-chat-form');
    form.noValidate = true;
    const max = motor.PARAMETROS.tamanhoMaximoPergunta;
    form.innerHTML = `
      <label for="${id}Pergunta" class="form-label fw-semibold small mb-1">Sua pergunta sobre a OPP</label>
      <div class="d-flex gap-2 align-items-start">
        <textarea id="${id}Pergunta" class="form-control form-control-sm" rows="2" maxlength="${max}"
          aria-describedby="${id}Ajuda ${id}Erro"></textarea>
        <button type="submit" class="btn btn-primary btn-sm fw-semibold">Enviar</button>
      </div>
      <div class="d-flex justify-content-between small mt-1">
        <span id="${id}Ajuda" class="text-muted">Até ${max} caracteres. Enter envia; Shift+Enter quebra a linha.</span>
        <span class="text-muted" aria-hidden="true"><span data-contador>0</span>/${max}</span>
      </div>
      <p id="${id}Erro" class="ia-erro small mb-0" aria-live="assertive"></p>
      <button type="button" class="btn btn-link btn-sm px-0 ia-limpar">Limpar conversa</button>`;
    container.appendChild(form);

    const campo = form.querySelector('textarea');
    const erro = form.querySelector('.ia-erro');
    const contadorEl = form.querySelector('[data-contador]');
    let contexto = {};

    campo.addEventListener('input', () => {
      contadorEl.textContent = campo.value.length;
      if (erro.textContent) {
        erro.textContent = '';
        campo.removeAttribute('aria-invalid');
      }
    });
    campo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      perguntar(campo.value);
    });
    form.querySelector('.ia-limpar').addEventListener('click', () => {
      log.innerHTML = '';
      contexto = {};
      campo.value = '';
      contadorEl.textContent = '0';
      campo.focus();
    });

    function adicionarPergunta(texto) {
      const m = el('div', 'ia-msg ia-msg-usuario');
      m.appendChild(el('span', 'visually-hidden', 'Você perguntou: '));
      m.appendChild(el('p', 'mb-0', texto));
      log.appendChild(m);
    }

    function adicionarResposta(r) {
      const m = el('div', `ia-msg ia-msg-assistente${r.tipo === 'nao_localizado' ? ' ia-msg-nao-localizado' : ''}`);
      m.appendChild(el('span', 'ia-msg-rotulo', 'Resposta automática - confira no manual'));
      m.appendChild(el('p', 'mb-1', r.texto));
      if (r.tipo === 'nao_localizado') {
        m.appendChild(el('p', 'mb-1 small', r.encaminhamento));
      }
      const rodape = el('div', 'd-flex flex-wrap align-items-center gap-2 small');
      if (r.fonte) {
        rodape.appendChild(el('span', 'text-muted', `Fonte: ${r.fonte.rotulo}`));
        const ver = el('a', 'btn btn-sm btn-outline-primary', 'Ver no manual');
        ver.href = prefixo + r.fonte.link;
        if (r.fonte.tela) ver.setAttribute('aria-label', `Ver no manual: ${r.fonte.tela}`);
        rodape.appendChild(ver);
      }
      if (r.confianca) rodape.appendChild(el('span', 'badge text-bg-light border', rotuloConfianca(r.confianca)));
      m.appendChild(rodape);
      log.appendChild(m);
    }

    function perguntar(texto) {
      const v = motor.validarPergunta(texto);
      if (!v.ok) {
        erro.textContent = v.mensagem;
        campo.setAttribute('aria-invalid', 'true');
        campo.focus();
        return;
      }
      adicionarPergunta(v.texto);
      const r = motor.responderAssistente(v.texto, base, contexto);
      adicionarResposta(r);
      if (r.tipo === 'resposta') contexto = { ultimoTrecho: r.trecho, ultimaPergunta: v.texto };
      campo.value = '';
      contadorEl.textContent = '0';
      log.scrollTop = log.scrollHeight;
    }

    return { perguntar, campo };
  }

  raiz.ChatOPP = { montar };

  // Página dedicada: monta em todo elemento com data-ia-chat.
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-ia-chat]').forEach((c) => montar(c, { raiz: c.getAttribute('data-raiz') || '' }));
  });
})(window);
