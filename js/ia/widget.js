/**
 * PORTAL OPP - BOTÃO FLUTUANTE DO ASSISTENTE
 * Incluído no índice e no simulador. Os arquivos do assistente (base,
 * motor e chat) só são baixados quando a pessoa abre o painel, para não
 * pesar o carregamento das páginas.
 */
(function () {
  'use strict';

  const script = document.currentScript;
  // Raiz do site a partir do endereço deste script (…/js/ia/widget.js).
  const raizUrl = new URL('../../', script.src);
  const versao = (script.src.split('?')[1] || '');
  const sufixo = versao ? `?${versao}` : '';

  function carregarScript(caminho) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = new URL(caminho, raizUrl).href + sufixo;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Falha ao carregar ${caminho}`));
      document.head.appendChild(s);
    });
  }

  function carregarCss(caminho) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = new URL(caminho, raizUrl).href + sufixo;
    document.head.appendChild(l);
  }

  // Caminho da página atual relativo à raiz, para preencher a "tela de origem".
  function origemAtual() {
    const atual = window.location.href.split('#')[0];
    return atual.startsWith(raizUrl.href) ? atual.slice(raizUrl.href.length) : '';
  }

  function iniciar() {
    carregarCss('css/ia.css');

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'ia-widget-botao';
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-controls', 'iaWidgetPainel');
    botao.innerHTML = '<i class="bi bi-chat-dots-fill" aria-hidden="true"></i><span>Dúvidas? Assistente OPP</span>';
    document.body.appendChild(botao);

    let painel = null;
    let carregando = null;

    function fechar() {
      if (!painel) return;
      painel.hidden = true;
      botao.setAttribute('aria-expanded', 'false');
      botao.focus();
    }

    function montarPainel() {
      painel = document.createElement('section');
      painel.id = 'iaWidgetPainel';
      painel.className = 'ia-widget-painel';
      painel.setAttribute('role', 'dialog');
      painel.setAttribute('aria-modal', 'false');
      painel.setAttribute('aria-labelledby', 'iaWidgetTitulo');
      painel.hidden = true;

      const origem = encodeURIComponent(origemAtual());
      painel.innerHTML = `
        <div class="ia-widget-cabecalho">
          <h2 id="iaWidgetTitulo" class="h6 mb-0"><i class="bi bi-chat-dots-fill me-1" aria-hidden="true"></i>Assistente OPP</h2>
          <button type="button" class="btn-close btn-close-white" aria-label="Fechar o assistente"></button>
        </div>
        <div class="ia-widget-corpo"><p class="small text-muted mb-0" role="status">Carregando o assistente...</p></div>
        <div class="ia-widget-rodape small">
          <a href="${new URL('ia/assistente/', raizUrl).href}">Abrir em página inteira</a>
          <a href="${new URL('ia/analise/', raizUrl).href}?origem=${origem}">Análise detalhada da pergunta</a>
        </div>`;
      document.body.appendChild(painel);
      painel.querySelector('.btn-close').addEventListener('click', fechar);
      painel.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });

      const corpo = painel.querySelector('.ia-widget-corpo');
      carregando = carregarScript('ia/base-conhecimento.js')
        .then(() => carregarScript('js/ia/motor.js'))
        .then(() => carregarScript('js/ia/chat.js'))
        .then(() => window.ChatOPP.montar(corpo, { raiz: raizUrl.href }))
        .catch(() => {
          // Falha de rede: avisa no painel; ao abrir de novo, tenta carregar outra vez.
          corpo.innerHTML = '';
          const p = document.createElement('p');
          p.className = 'alert alert-warning mb-0';
          p.setAttribute('role', 'alert');
          p.textContent = 'O assistente não carregou. Verifique a conexão, feche e abra de novo. As trilhas continuam disponíveis.';
          corpo.appendChild(p);
          painel.dataset.falhou = 'true';
          return null;
        });
    }

    botao.addEventListener('click', () => {
      if (painel && !painel.hidden) {
        fechar();
        return;
      }
      if (painel && painel.dataset.falhou) {
        painel.remove();
        painel = null;
      }
      if (!painel) montarPainel();
      painel.hidden = false;
      botao.setAttribute('aria-expanded', 'true');
      Promise.resolve(carregando).then((chat) => {
        if (chat && chat.campo) chat.campo.focus();
        else if (painel) painel.querySelector('.btn-close').focus();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
