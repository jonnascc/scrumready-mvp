/**
 * ScrumReady UI Controller
 * - Alternância de idioma/moeda (PT-BR R$25 / EN €5)
 * - Botão "Ver original em Inglês" dentro das questões em português
 * - Fluxo de Checkout Stripe + Modal de Reserva Beta
 */
document.addEventListener('DOMContentLoaded', async () => {
  const defaultLang = navigator.language && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  const state = {
    lang: defaultLang,
    showEnglishOverlay: false,
    selectedPlan: 'pass_30',
    simulator: null
  };

  // DOM References
  const btnLangPt = document.getElementById('btn-lang-pt');
  const btnLangEn = document.getElementById('btn-lang-en');
  const btnToggleEn = document.getElementById('btn-toggle-en');
  const toggleEnLabel = document.getElementById('toggle-en-label');
  const enBox = document.getElementById('sim-en-box');
  const enQuestionText = document.getElementById('sim-en-question-text');

  const simQuestionView = document.getElementById('sim-question-view');
  const simResultView = document.getElementById('sim-result-view');
  const simDomainBadge = document.getElementById('sim-domain-badge');
  const simCounter = document.getElementById('sim-counter');
  const simProgressFill = document.getElementById('sim-progress-fill');
  const simTypeTag = document.getElementById('sim-type-tag');
  const simDiffTag = document.getElementById('sim-diff-tag');
  const simQuestionText = document.getElementById('sim-question-text');
  const simSelectionHint = document.getElementById('sim-selection-hint');
  const simOptionsList = document.getElementById('sim-options-list');

  const expBox = document.getElementById('sim-explanation-box');
  const expStatus = document.getElementById('sim-explanation-status');
  const expText = document.getElementById('sim-explanation-text');
  const expRef = document.getElementById('sim-source-ref');

  const btnSubmit = document.getElementById('btn-submit-answer');
  const btnNext = document.getElementById('btn-next-question');
  const btnRestart = document.getElementById('btn-restart-sim');

  // Modal Refs
  const betaModal = document.getElementById('beta-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPlanTitle = document.getElementById('modal-plan-title');
  const betaLeadForm = document.getElementById('beta-lead-form');
  const betaEmailInput = document.getElementById('beta-email-input');
  const modalSuccessMsg = document.getElementById('modal-success-msg');

  const DOMAIN_NAMES = {
    understanding_and_applying_scrum: 'Understanding & Applying Scrum',
    developing_people_and_teams: 'Developing People & Teams',
    managing_products_with_agility: 'Managing Products with Agility',
    scaling_and_nexus: 'Scaling & Nexus'
  };

  function applyTranslations() {
    const dict = APP_CONFIG.i18n[state.lang];
    const prices = APP_CONFIG.pricing[state.lang];

    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';

    btnLangPt.classList.toggle('active', state.lang === 'pt');
    btnLangEn.classList.toggle('active', state.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update dynamic pricing numbers
    document.getElementById('price-30-old').textContent = prices.pass_30.old;
    document.getElementById('price-30-current').textContent = prices.pass_30.current;
    document.getElementById('price-60-old').textContent = prices.pass_60.old;
    document.getElementById('price-60-current').textContent = prices.pass_60.current;

    // Show "Ver original em Inglês" button only when UI is in Portuguese
    btnToggleEn.classList.toggle('hidden', state.lang === 'en');

    if (state.simulator) {
      if (!simResultView.classList.contains('hidden')) {
        renderResultView();
      } else {
        renderCurrentQuestion();
      }
    }
  }

  function renderCurrentQuestion() {
    const sim = state.simulator;
    const q = sim.getCurrentQuestion();
    const dict = APP_CONFIG.i18n[state.lang];
    const isPt = state.lang === 'pt';

    const currentNum = sim.currentIndex + 1;
    const totalNum = sim.sessionQuestions.length;
    const progressPct = Math.round((currentNum / totalNum) * 100);

    simDomainBadge.textContent = DOMAIN_NAMES[q.domain] || q.domain;
    simCounter.textContent = isPt
      ? `Questão ${currentNum} de ${totalNum}`
      : `Question ${currentNum} of ${totalNum}`;
    simProgressFill.style.width = `${progressPct}%`;

    // Type & Difficulty tags
    if (q.type === 'multiple_choice') {
      simTypeTag.textContent = dict.type_multiple;
    } else if (q.type === 'true_false') {
      simTypeTag.textContent = dict.type_tf;
    } else {
      simTypeTag.textContent = dict.type_single;
    }

    simDiffTag.textContent = `Level: ${q.difficulty.toUpperCase()}`;

    // Question text
    simQuestionText.textContent = isPt ? q.question_pt : q.question_en;

    // English reference box when in PT mode
    if (isPt && state.showEnglishOverlay) {
      enBox.classList.remove('hidden');
      enQuestionText.textContent = q.question_en;
      btnToggleEn.classList.add('active');
      toggleEnLabel.textContent = dict.toggle_en_hide;
    } else {
      enBox.classList.add('hidden');
      btnToggleEn.classList.remove('active');
      toggleEnLabel.textContent = dict.toggle_en_show;
    }

    // Multiple choice selection counter hint
    const required = sim.getRequiredCount(q);
    if (required > 1) {
      simSelectionHint.classList.remove('hidden');
      simSelectionHint.textContent = isPt
        ? `Selecione exatamente ${required} opções (${sim.selectedOptions.size}/${required} selecionadas)`
        : `Select exactly ${required} options (${sim.selectedOptions.size}/${required} selected)`;
    } else {
      simSelectionHint.classList.add('hidden');
    }

    // Render options
    simOptionsList.innerHTML = '';
    q.options.forEach((opt) => {
      const div = document.createElement('div');
      div.className = 'option-item';

      const isSelected = sim.selectedOptions.has(opt.id);
      if (isSelected) div.classList.add('selected');

      if (sim.isAnswered) {
        div.classList.add('locked');
        const isCorrectOpt = q.correct_options.includes(opt.id);
        if (isCorrectOpt) {
          div.classList.add('correct');
        } else if (isSelected && !isCorrectOpt) {
          div.classList.add('incorrect');
        }
      }

      const mainText = isPt ? opt.text_pt : opt.text_en;
      const subEnHtml =
        isPt && state.showEnglishOverlay
          ? `<span class="option-en-sub">🇬🇧 ${opt.text_en}</span>`
          : '';

      div.innerHTML = `
        <span class="option-marker">${opt.id}</span>
        <div class="option-texts">
          <span>${mainText}</span>
          ${subEnHtml}
        </div>
      `;

      div.addEventListener('click', () => {
        if (sim.isAnswered) return;
        sim.toggleOption(opt.id);
        renderCurrentQuestion();
      });

      simOptionsList.appendChild(div);
    });

    // Submit & Explanation states
    btnSubmit.textContent = dict.submit_btn;
    btnSubmit.disabled = !sim.canSubmit();
    btnSubmit.classList.toggle('hidden', sim.isAnswered);

    if (sim.isAnswered) {
      const lastResult = sim.results[sim.results.length - 1];
      expBox.classList.remove('hidden');
      expStatus.textContent = lastResult.isCorrect ? dict.correct_banner : dict.incorrect_banner;
      expStatus.className = `explanation-header ${lastResult.isCorrect ? 'pass' : 'fail'}`;
      expText.textContent = isPt ? q.explanation_pt : q.explanation_en;
      expRef.textContent = `Ref: ${q.source_ref}`;

      btnNext.classList.remove('hidden');
      const hasMore = sim.currentIndex + 1 < sim.sessionQuestions.length;
      btnNext.textContent = hasMore ? dict.next_btn : dict.finish_btn;
    } else {
      expBox.classList.add('hidden');
      btnNext.classList.add('hidden');
    }
  }

  function renderResultView() {
    const report = state.simulator.getReadinessReport();
    const isPt = state.lang === 'pt';

    simQuestionView.classList.add('hidden');
    simResultView.classList.remove('hidden');

    document.getElementById('res-headline').textContent = isPt
      ? `Você acertou ${report.correctCount} de ${report.total} (${report.scorePct}%)`
      : `You scored ${report.correctCount} out of ${report.total} (${report.scorePct}%)`;

    document.getElementById('res-subtext').textContent = isPt
      ? report.isPassing
        ? 'Excelente ritmo! Você superou a nota de corte de 85%. Continue treinando para manter consistência.'
        : 'A nota de corte oficial da Scrum.org é 85%. Veja abaixo exatamente onde você perdeu pontos:'
      : report.isPassing
        ? 'Great pace! You cleared the 85% passing threshold. Keep drilling to lock in consistency.'
        : 'The official Scrum.org passing score is 85%. See your domain-by-domain breakdown below:';

    document.getElementById('res-score-pct').textContent = `${report.scorePct}%`;

    const badge = document.getElementById('res-readiness-badge');
    if (report.isPassing) {
      badge.classList.add('approved');
      badge.textContent = isPt ? 'Acima do Corte (85%)' : 'Above Threshold (85%)';
    } else {
      badge.classList.remove('approved');
      badge.textContent = isPt ? 'Abaixo do Corte (85%)' : 'Below Threshold (85%)';
    }

    const breakdownContainer = document.getElementById('res-domains-breakdown');
    breakdownContainer.innerHTML = '';

    report.domains.forEach((d) => {
      const colorClass = d.pct >= 85 ? 'green' : d.pct >= 60 ? 'gold' : 'aqua';
      const row = document.createElement('div');
      row.className = 'domain-item';
      row.innerHTML = `
        <div class="domain-meta">
          <span>${d.label} (${d.correct}/${d.total})</span>
          <strong>${d.pct}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${colorClass}" style="width: ${d.pct}%"></div>
        </div>
      `;
      breakdownContainer.appendChild(row);
    });
  }

  // Event Listeners: Language Switcher
  btnLangPt.addEventListener('click', () => {
    state.lang = 'pt';
    applyTranslations();
  });

  btnLangEn.addEventListener('click', () => {
    state.lang = 'en';
    state.showEnglishOverlay = false;
    applyTranslations();
  });

  // Event Listener: Toggle Original English in PT mode
  btnToggleEn.addEventListener('click', () => {
    state.showEnglishOverlay = !state.showEnglishOverlay;
    renderCurrentQuestion();
  });

  // Event Listeners: Simulator Controls
  btnSubmit.addEventListener('click', () => {
    state.simulator.submitAnswer();
    renderCurrentQuestion();
  });

  btnNext.addEventListener('click', () => {
    const moved = state.simulator.nextQuestion();
    if (moved) {
      renderCurrentQuestion();
    } else {
      renderResultView();
    }
  });

  btnRestart.addEventListener('click', () => {
    state.simulator.reset();
    simResultView.classList.add('hidden');
    simQuestionView.classList.remove('hidden');
    renderCurrentQuestion();
  });

  // Checkout Triggers (Stripe Payment Link or Beta Reservation Modal)
  document.querySelectorAll('.checkout-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planKey = btn.getAttribute('data-plan');
      state.selectedPlan = planKey;
      const planData = APP_CONFIG.pricing[state.lang][planKey];

      if (planData && planData.stripeUrl) {
        window.location.href = planData.stripeUrl;
        return;
      }

      // Open Beta Reservation Modal if Stripe URL is not yet configured
      const planLabel =
        state.lang === 'pt'
          ? planKey === 'pass_30'
            ? `Passe de Acesso — 30 Dias (${planData.current})`
            : `Passe de Acesso — 60 Dias (${planData.current})`
          : planKey === 'pass_30'
            ? `30-Day Full Access Pass (${planData.current})`
            : `60-Day Full Access Pass (${planData.current})`;

      modalPlanTitle.textContent = planLabel;
      modalSuccessMsg.classList.add('hidden');
      betaLeadForm.classList.remove('hidden');
      betaModal.classList.remove('hidden');
    });
  });

  modalCloseBtn.addEventListener('click', () => {
    betaModal.classList.add('hidden');
  });

  betaModal.addEventListener('click', (e) => {
    if (e.target === betaModal) {
      betaModal.classList.add('hidden');
    }
  });

  betaLeadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = betaEmailInput.value.trim();
    if (!email) return;

    const leadPayload = {
      email,
      plan: state.selectedPlan,
      lang: state.lang,
      currency: APP_CONFIG.pricing[state.lang].currency,
      price: APP_CONFIG.pricing[state.lang][state.selectedPlan].current,
      timestamp: new Date().toISOString()
    };

    // Persist locally for inspection
    const existingLeads = JSON.parse(localStorage.getItem('scrumready_beta_leads') || '[]');
    existingLeads.push(leadPayload);
    localStorage.setItem('scrumready_beta_leads', JSON.stringify(existingLeads));

    if (APP_CONFIG.leadWebhookUrl) {
   try {
     await fetch(APP_CONFIG.leadWebhookUrl, {
       method: 'POST',
       mode: 'no-cors',
       headers: { 'Content-Type': 'text/plain;charset=utf-8' },
       body: JSON.stringify(leadPayload)
     });
   } catch (err) {
     console.warn('Webhook delivery warning:', err);
   }
 }

    betaLeadForm.classList.add('hidden');
    modalSuccessMsg.classList.remove('hidden');
    betaEmailInput.value = '';
  });

  // Boot: Load Clara's 15 Questions JSON
  try {
    const response = await fetch(APP_CONFIG.questionsUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const questions = await response.json();
    state.simulator = new ReadinessSimulator(questions, APP_CONFIG.sampleSize);
    applyTranslations();
  } catch (error) {
    console.error('Failed to load questions:', error);
    simQuestionText.textContent =
      state.lang === 'pt'
        ? 'Aviso: Abra este projeto via servidor local (Live Server) ou GitHub Pages para carregar o arquivo data/psm1/questions.json.'
        : 'Notice: Serve this project via a local server or GitHub Pages to load data/psm1/questions.json.';
  }
});
