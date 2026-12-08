/**
 * ==========================================================================
 * PORTAL OPP (DTPAR / TRANSFEREGOV.BR) - MENTOR DE INTENÇÕES
 * JavaScript Vanilla (ES6+)
 * 
 * Os passos de cada trilha ficam em js/trilhas.js (window.TRILHAS_OPP).
 * 
 * Recursos:
 *   - Pedagogia em 2 Tempos (Observar Campos -> Agir no Botão)
 *   - Botão Funcional de Copiar o Código do Lote (com feedback imediato)
 *   - Seletor de Trilha Dinâmico
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initTriageSystem();
  initTableSearch();
  initContagemPassos();
  initSimulator();
});

/**
 * Número de passos exibido no índice e no seletor de trilhas, lido de
 * js/trilhas.js para não divergir da simulação. O HTML traz o mesmo número
 * como texto inicial, para quem navega sem JavaScript.
 */
function initContagemPassos() {
  const trilhas = window.TRILHAS_OPP || {};
  document.querySelectorAll('[data-contagem]').forEach((el) => {
    const trilha = trilhas[el.getAttribute('data-contagem')];
    if (trilha) {
      const total = trilha.passos.length;
      el.textContent = `${total} ${total === 1 ? 'passo' : 'passos'}`;
    }
  });
}

/**
 * --------------------------------------------------------------------------
 * 1. TRIAGEM POR INTENÇÕES (Índice Mestre)
 * --------------------------------------------------------------------------
 */
function initTriageSystem() {
  const triageCards = Array.from(document.querySelectorAll('.triage-card'));
  if (!triageCards.length) return;

  const intentionPanels = document.querySelectorAll('.intention-panel');

  // Abas no padrão WAI-ARIA: Tab entra na aba ativa; setas, Home e End
  // trocam de aba; Enter ou Espaço ativam a aba com foco.
  function ativarCard(card, rolar = true) {
    const targetIntention = card.getAttribute('data-intention');

    triageCards.forEach((c) => {
      const ativo = c === card;
      c.classList.toggle('active', ativo);
      c.setAttribute('aria-selected', ativo ? 'true' : 'false');
      c.setAttribute('tabindex', ativo ? '0' : '-1');
    });

    intentionPanels.forEach((panel) => {
      panel.classList.toggle('d-none', panel.id !== `panel-${targetIntention}`);
    });

    // Troca de aba limpa a busca, para a lista mostrar o painel escolhido.
    const searchInput = document.getElementById('searchTasksInput');
    if (searchInput && searchInput.value) {
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input'));
    }

    const targetContainer = document.getElementById('intentionContentArea');
    if (rolar && targetContainer) {
      targetContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  triageCards.forEach((card, i) => {
    card.addEventListener('click', () => ativarCard(card));

    card.addEventListener('keydown', (event) => {
      let destino = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        destino = triageCards[(i + 1) % triageCards.length];
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        destino = triageCards[(i - 1 + triageCards.length) % triageCards.length];
      } else if (event.key === 'Home') {
        destino = triageCards[0];
      } else if (event.key === 'End') {
        destino = triageCards[triageCards.length - 1];
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        ativarCard(card);
        return;
      }
      if (destino) {
        event.preventDefault();
        ativarCard(destino, false);
        destino.focus();
      }
    });
  });
}

/**
 * --------------------------------------------------------------------------
 * 2. BUSCA VISUAL DIRETA
 * --------------------------------------------------------------------------
 */
function initTableSearch() {
  const searchInput = document.getElementById('searchTasksInput');
  if (!searchInput) return;

  const noResultsAlert = document.getElementById('noResultsAlert');

  // Com termo de busca, mostra todos os painéis que têm tarefa encontrada
  // (não só o da aba ativa). Sem termo, volta a mostrar o painel da aba ativa.
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    const panels = document.querySelectorAll('.intention-panel');
    let visibleCount = 0;

    panels.forEach((panel) => {
      let visiveisNoPainel = 0;
      panel.querySelectorAll('.task-row').forEach((row) => {
        const taskTitle = row.querySelector('.task-title')?.textContent.toLowerCase() || '';
        const taskCode = row.querySelector('.task-code')?.textContent.toLowerCase() || '';
        const taskTags = row.querySelector('.task-tags')?.textContent.toLowerCase() || '';
        const combinedText = `${taskTitle} ${taskCode} ${taskTags}`;
        const encontrada = combinedText.includes(query);
        row.style.display = encontrada ? '' : 'none';
        if (encontrada) visiveisNoPainel++;
      });
      visibleCount += visiveisNoPainel;

      if (query) {
        panel.classList.toggle('d-none', visiveisNoPainel === 0);
      }
    });

    if (!query) {
      const activeCard = document.querySelector('.triage-card.active');
      const activePanelId = activeCard ? `panel-${activeCard.getAttribute('data-intention')}` : null;
      panels.forEach((panel) => {
        panel.classList.toggle('d-none', activePanelId !== null && panel.id !== activePanelId);
      });
    }

    if (noResultsAlert) {
      noResultsAlert.classList.toggle('d-none', !query || visibleCount > 0);
    }
  });
}

/**
 * --------------------------------------------------------------------------
 * 3. MOTOR DO SIMULADOR PRÁTICO: MULTI-TRILHAS (49 LÂMINAS)
 * --------------------------------------------------------------------------
 */
function initSimulator() {
  const simulatorViewport = document.getElementById('simulatorViewport');
  if (!simulatorViewport) return;

  const screenImg = document.getElementById('simulatorScreenImg');
  const hotspotsContainer = document.getElementById('simulatorHotspots');
  const instructionText = document.getElementById('instructionText');
  const stepBadge = document.getElementById('instructionStepBadge');
  const progressBar = document.getElementById('simulatorProgressBar');
  const successOverlay = document.getElementById('simulatorSuccessOverlay');
  const btnRestart = document.getElementById('btnRestartSimulation');
  const btnPrevStep = document.getElementById('btnPrevStep');
  const pageTitle = document.getElementById('taskMainTitle');
  const copyLoteBtnContainer = document.getElementById('copyLoteContainer');
  const btnContinue = document.getElementById('btnContinueStep');
  const btnNextTrilha = document.getElementById('btnNextTrilha');

  let transitionTimer = null;

  // Identifica a trilha pela URL (?tipo=login|pix|boleto|autorizar|erros)
  // e, opcionalmente, o passo inicial (&passo=N, contado a partir de 1).
  const urlParams = new URLSearchParams(window.location.search);
  const currentFlowType = urlParams.get('tipo') || 'pix';

  // Atualiza as abas no topo da página de simulação (se existirem)
  const navPills = document.querySelectorAll('.sim-nav-pill');
  navPills.forEach(pill => {
    const ativa = pill.getAttribute('data-tipo') === currentFlowType;
    pill.classList.toggle('active', ativa);
    if (ativa) {
      pill.setAttribute('aria-current', 'page');
    } else {
      pill.removeAttribute('aria-current');
    }
  });

  // Dados das trilhas: js/trilhas.js (window.TRILHAS_OPP)
  const trilhas = window.TRILHAS_OPP || {};
  const trilhaAtual = Object.prototype.hasOwnProperty.call(trilhas, currentFlowType) ? trilhas[currentFlowType] : null;
  const simulationSteps = trilhaAtual ? trilhaAtual.passos : [];
  if (trilhaAtual) {
    if (pageTitle) pageTitle.textContent = trilhaAtual.titulo;
    document.title = `${trilhaAtual.titulo} | Simulador Prático OPP`;
  }

  function aplicarArea(elemento, area) {
    elemento.style.top = `${area.top}%`;
    elemento.style.left = `${area.left}%`;
    elemento.style.width = `${area.width}%`;
    elemento.style.height = `${area.height}%`;
  }

  let currentStepIndex = 0;

  // moverFoco: usado quando a troca de passo vem de uma ação da pessoa
  // (clique, teclado). O botão clicado deixa de existir; o foco vai para
  // o próximo ponto de ação, para quem navega por teclado não voltar ao topo.
  function renderStep(index, moverFoco = false) {
    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    if (index >= simulationSteps.length) {
      showCompletion(moverFoco);
      return;
    }

    if (successOverlay) {
      successOverlay.classList.add('d-none');
    }

    const step = simulationSteps[index];
    const phase = `Passo ${index + 1} de ${simulationSteps.length}: ${step.titulo}`;

    if (screenImg) {
      screenImg.src = step.imagem;
      screenImg.alt = step.alt || `Simulação Transferegov.br: ${phase}`;
    }

    if (stepBadge) {
      stepBadge.textContent = phase;
    }

    if (progressBar) {
      const progressPercent = Math.round(((index + 1) / simulationSteps.length) * 100);
      progressBar.style.width = `${progressPercent}%`;
      progressBar.parentElement.setAttribute('aria-valuenow', progressPercent);
      progressBar.textContent = `${progressPercent}%`;
    }

    if (btnPrevStep) {
      btnPrevStep.disabled = (index === 0);
    }

    // Exibe ou oculta o container de copiar código do lote
    if (copyLoteBtnContainer) {
      if (step.codigoLote) {
        copyLoteBtnContainer.classList.remove('d-none');
        setupCopyLoteButton(step.codigoLote);
      } else {
        copyLoteBtnContainer.classList.add('d-none');
      }
    }

    // Passo sem botão na lâmina: o avanço é pelo botão "Continuar", fora da imagem.
    if (btnContinue) {
      btnContinue.classList.toggle('d-none', Boolean(step.agir));
    }

    if (step.observar) {
      renderTempo1(step);
    } else {
      renderTempo2(step);
    }

    if (moverFoco) {
      const alvo = (!step.agir && btnContinue) ? btnContinue : simulatorViewport;
      alvo.focus({ preventScroll: true });
    }
  }

  function renderTempo1(step) {
    if (!hotspotsContainer) return;
    hotspotsContainer.innerHTML = '';

    if (instructionText) {
      instructionText.innerHTML = `
        <span class="instruction-phase-indicator phase-observe me-2"><i class="bi bi-eye"></i> 1. Observar</span>
        ${step.observar.texto}
      `;
    }

    const previewBox = document.createElement('div');
    previewBox.className = 'fields-preview-box';
    aplicarArea(previewBox, step.observar.area);

    const hint = document.createElement('span');
    hint.className = 'fields-preview-hint';
    hint.innerHTML = `<i class="bi bi-info-circle me-1"></i> ${step.observar.area.dica}`;
    previewBox.appendChild(hint);

    hotspotsContainer.appendChild(previewBox);

    transitionTimer = setTimeout(() => {
      renderTempo2(step);
    }, 1800);

    simulatorViewport.onclick = (e) => {
      if (!e.target.closest('.simulator-action-btn') && !e.target.closest('#simulatorSuccessOverlay')) {
        if (transitionTimer) {
          clearTimeout(transitionTimer);
          transitionTimer = null;
        }
        renderTempo2(step);
      }
    };
  }

  function renderTempo2(step) {
    if (!hotspotsContainer) return;

    if (!step.agir) {
      renderContinuar(step);
      return;
    }

    hotspotsContainer.innerHTML = '';

    simulatorViewport.onclick = (e) => {
      if (!e.target.closest('.simulator-action-btn') && !e.target.closest('#simulatorSuccessOverlay')) {
        triggerWrongClickFeedback();
      }
    };

    if (instructionText) {
      instructionText.innerHTML = `
        <span class="instruction-phase-indicator phase-act me-2"><i class="bi bi-hand-index"></i> 2. Agir</span>
        ${step.agir.texto}
      `;
    }

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'simulator-action-btn';
    aplicarArea(actionBtn, step.agir.area);
    actionBtn.setAttribute('aria-label', step.agir.area.dica);
    actionBtn.setAttribute('title', step.agir.area.dica);

    const hintBadge = document.createElement('span');
    hintBadge.className = 'action-btn-hint';
    hintBadge.innerHTML = `<i class="bi bi-cursor-fill me-1"></i> ${step.agir.area.dica}`;
    actionBtn.appendChild(hintBadge);

    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentStepIndex++;
      renderStep(currentStepIndex, true);
    });

    hotspotsContainer.appendChild(actionBtn);
  }

  // Lâmina sem botão a clicar (texto, mensagem de sucesso, tela que continua
  // na lâmina seguinte): mantém a área de conferência e avança por "Continuar".
  function renderContinuar(step) {
    if (!step.observar) {
      hotspotsContainer.innerHTML = '';
    }
    simulatorViewport.onclick = null;

    if (instructionText) {
      instructionText.innerHTML = `
        <span class="instruction-phase-indicator phase-act me-2"><i class="bi bi-arrow-right-circle"></i> Continuar</span>
        ${step.continuar.texto}
      `;
    }
  }

  function setupCopyLoteButton(code) {
    const btn = document.getElementById('btnCopyLoteCode');
    if (!btn) return;

    btn.onclick = () => {
      navigator.clipboard.writeText(code).then(() => {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i> Código ${code} Copiado!`;
        btn.classList.add('btn-success');
        btn.classList.remove('btn-warning');
        setTimeout(() => {
          btn.innerHTML = originalHtml;
          btn.classList.remove('btn-success');
          btn.classList.add('btn-warning');
        }, 2500);
      });
    };
  }

  function triggerWrongClickFeedback() {
    simulatorViewport.classList.remove('wrong-click');
    void simulatorViewport.offsetWidth;
    simulatorViewport.classList.add('wrong-click');
  }

  function showCompletion(moverFoco = false) {
    if (btnContinue) {
      btnContinue.classList.add('d-none');
    }
    simulatorViewport.onclick = null;

    // Próxima trilha da sequência do processo (definida em js/trilhas.js)
    const proximaChave = trilhaAtual && trilhaAtual.proxima;
    const proxima = proximaChave && trilhas[proximaChave];
    if (btnNextTrilha) {
      if (proxima) {
        btnNextTrilha.href = `opp_emissao.html?tipo=${encodeURIComponent(proximaChave)}`;
        const rotulo = btnNextTrilha.querySelector('.rotulo-proxima-trilha');
        if (rotulo) rotulo.textContent = `Próxima trilha: ${proxima.titulo}`;
        btnNextTrilha.classList.remove('d-none');
      } else {
        btnNextTrilha.classList.add('d-none');
      }
    }

    if (successOverlay) {
      successOverlay.classList.remove('d-none');
    }
    if (instructionText) {
      instructionText.innerHTML = '<strong>Trilha Concluída!</strong> Você finalizou com êxito todos os passos oficiais do Transferegov.br.';
    }
    if (stepBadge) {
      stepBadge.textContent = 'Concluído';
    }
    if (progressBar) {
      progressBar.style.width = '100%';
      progressBar.parentElement.setAttribute('aria-valuenow', 100);
      progressBar.textContent = '100%';
    }
    if (hotspotsContainer) {
      hotspotsContainer.innerHTML = '';
    }

    if (moverFoco && successOverlay) {
      const alvo = (proxima && btnNextTrilha) ? btnNextTrilha : successOverlay.querySelector('a:not(.d-none), button:not(.d-none)');
      if (alvo) alvo.focus({ preventScroll: true });
    }
  }

  // Endereço com ?tipo= desconhecido (ou dados das trilhas que não carregaram):
  // avisa e devolve ao índice, sem simular.
  function showTrilhaInexistente() {
    const dadosCarregados = Boolean(window.TRILHAS_OPP);
    const titulo = dadosCarregados ? 'Trilha não encontrada' : 'Simulação indisponível';
    document.title = `${titulo} | Simulador Prático OPP`;
    if (pageTitle) pageTitle.textContent = titulo;
    if (stepBadge) stepBadge.textContent = titulo;
    if (instructionText) {
      instructionText.innerHTML = dadosCarregados
        ? 'O endereço indica uma trilha que não existe. Escolha uma trilha acima ou <a href="index.html">volte ao índice de tarefas</a>.'
        : 'Não foi possível carregar as telas da simulação. Verifique a conexão e recarregue a página, ou <a href="index.html">volte ao índice de tarefas</a>.';
    }
    if (screenImg) {
      screenImg.removeAttribute('src');
      screenImg.alt = '';
      screenImg.hidden = true;
    }
    if (progressBar) progressBar.parentElement.classList.add('d-none');
    if (btnPrevStep) btnPrevStep.disabled = true;
    if (btnRestart) btnRestart.disabled = true;
    if (btnContinue) btnContinue.classList.add('d-none');
    if (copyLoteBtnContainer) copyLoteBtnContainer.classList.add('d-none');
  }

  if (btnContinue) {
    btnContinue.addEventListener('click', () => {
      if (currentStepIndex < simulationSteps.length) {
        currentStepIndex++;
        renderStep(currentStepIndex, true);
      }
    });
  }

  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      currentStepIndex = 0;
      renderStep(currentStepIndex, true);
    });
  }

  if (btnPrevStep) {
    btnPrevStep.addEventListener('click', () => {
      if (currentStepIndex > 0) {
        currentStepIndex = Math.min(currentStepIndex, simulationSteps.length) - 1;
        renderStep(currentStepIndex, true);
      }
    });
  }

  // Controle de Tela Cheia / Modo Imersivo para Smartphones e Apresentações
  const btnFullscreen = document.getElementById('btnToggleFullscreen');
  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', () => {
      const targetWrapper = document.querySelector('.simulator-wrapper') || simulatorViewport;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (targetWrapper.requestFullscreen) {
          targetWrapper.requestFullscreen().catch(() => {});
        } else if (targetWrapper.webkitRequestFullscreen) {
          targetWrapper.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    });

    const updateFullscreenBtnState = () => {
      const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
      if (isFs) {
        btnFullscreen.innerHTML = '<i class="bi bi-fullscreen-exit me-1"></i> <span class="d-none d-sm-inline">Sair</span>';
      } else {
        btnFullscreen.innerHTML = '<i class="bi bi-arrows-fullscreen me-1"></i> <span class="d-none d-sm-inline">Tela Cheia</span>';
      }
    };

    document.addEventListener('fullscreenchange', updateFullscreenBtnState);
    document.addEventListener('webkitfullscreenchange', updateFullscreenBtnState);
  }

  // Fechar o aviso de rotação de tela quando o usuário clicar no 'X'
  const btnDismissRotate = document.getElementById('btnDismissRotate');
  const rotateNotice = document.getElementById('rotateScreenNotice');
  if (btnDismissRotate && rotateNotice) {
    btnDismissRotate.addEventListener('click', () => {
      rotateNotice.style.display = 'none';
    });
  }

  if (!trilhaAtual) {
    showTrilhaInexistente();
    return;
  }

  // Abre direto num passo quando o endereço traz &passo=N (1 a N).
  const passoInicial = parseInt(urlParams.get('passo'), 10);
  if (passoInicial >= 1 && passoInicial <= simulationSteps.length) {
    currentStepIndex = passoInicial - 1;
  }
  renderStep(currentStepIndex);
}
