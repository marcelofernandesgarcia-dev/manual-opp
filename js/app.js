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
  initSimulator();
});

/**
 * --------------------------------------------------------------------------
 * 1. TRIAGEM POR INTENÇÕES (Índice Mestre)
 * --------------------------------------------------------------------------
 */
function initTriageSystem() {
  const triageCards = document.querySelectorAll('.triage-card');
  if (!triageCards.length) return;

  const intentionPanels = document.querySelectorAll('.intention-panel');

  triageCards.forEach((card) => {
    card.addEventListener('click', () => {
      const targetIntention = card.getAttribute('data-intention');

      triageCards.forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-selected', 'true');

      intentionPanels.forEach((panel) => {
        if (panel.id === `panel-${targetIntention}`) {
          panel.classList.remove('d-none');
        } else {
          panel.classList.add('d-none');
        }
      });

      const targetContainer = document.getElementById('intentionContentArea');
      if (targetContainer) {
        targetContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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

  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    const taskRows = document.querySelectorAll('.task-row');
    let visibleCount = 0;

    taskRows.forEach((row) => {
      const taskTitle = row.querySelector('.task-title')?.textContent.toLowerCase() || '';
      const taskCode = row.querySelector('.task-code')?.textContent.toLowerCase() || '';
      const taskTags = row.querySelector('.task-tags')?.textContent.toLowerCase() || '';
      const combinedText = `${taskTitle} ${taskCode} ${taskTags}`;

      if (combinedText.includes(query)) {
        row.style.display = '';
        visibleCount++;
      } else {
        row.style.display = 'none';
      }
    });

    if (noResultsAlert) {
      noResultsAlert.classList.toggle('d-none', visibleCount > 0);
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

  let transitionTimer = null;

  // Identifica a trilha pela URL (?tipo=pix, ?tipo=boleto, ?tipo=login, ?tipo=erros)
  const urlParams = new URLSearchParams(window.location.search);
  const currentFlowType = urlParams.get('tipo') || 'pix';

  // Atualiza as abas no topo da página de simulação (se existirem)
  const navPills = document.querySelectorAll('.sim-nav-pill');
  navPills.forEach(pill => {
    if (pill.getAttribute('data-tipo') === currentFlowType) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });

  // Dados das trilhas: js/trilhas.js (window.TRILHAS_OPP)
  const trilhas = window.TRILHAS_OPP || {};
  const trilhaAtual = trilhas[currentFlowType];
  const simulationSteps = trilhaAtual ? trilhaAtual.passos : [];
  if (trilhaAtual && pageTitle) pageTitle.textContent = trilhaAtual.titulo;

  function aplicarArea(elemento, area) {
    elemento.style.top = `${area.top}%`;
    elemento.style.left = `${area.left}%`;
    elemento.style.width = `${area.width}%`;
    elemento.style.height = `${area.height}%`;
  }

  let currentStepIndex = 0;

  function renderStep(index) {
    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    if (index >= simulationSteps.length) {
      showCompletion();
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
      progressBar.setAttribute('aria-valuenow', progressPercent);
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

    if (step.observar) {
      renderTempo1(step);
    } else {
      renderTempo2(step);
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
      renderStep(currentStepIndex);
    });

    hotspotsContainer.appendChild(actionBtn);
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

  function showCompletion() {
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
      progressBar.setAttribute('aria-valuenow', 100);
      progressBar.textContent = '100%';
    }
    if (hotspotsContainer) {
      hotspotsContainer.innerHTML = '';
    }
  }

  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      currentStepIndex = 0;
      renderStep(currentStepIndex);
    });
  }

  if (btnPrevStep) {
    btnPrevStep.addEventListener('click', () => {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        renderStep(currentStepIndex);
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

  renderStep(0);
}
