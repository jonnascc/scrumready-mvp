/**
 * ScrumReady MVP Configuration
 * - Preços Beta (EUR / BRL)
 * - Links de Checkout Stripe (cole suas URLs reais do Stripe Payment Links quando ativar)
 * - Copy bilíngue completa (Vicente)
 */
const APP_CONFIG = {
  sampleSize: 10,
  passingScorePct: 85,
  questionsUrl: 'data/psm1/questions.json',

  // Opcional: URL de webhook (ex: Formspree / Google Apps Script) para capturar leads do modal Beta
  leadWebhookUrl: '',

  pricing: {
    pt: {
      currency: 'BRL',
      pass_30: {
        current: 'R$ 25',
        old: 'R$ 50',
        stripeUrl: '' // Ex: 'https://buy.stripe.com/...'
      },
      pass_60: {
        current: 'R$ 40',
        old: 'R$ 80',
        stripeUrl: '' // Ex: 'https://buy.stripe.com/...'
      }
    },
    en: {
      currency: 'EUR',
      pass_30: {
        current: '€5',
        old: '€10',
        stripeUrl: '' // Ex: 'https://buy.stripe.com/...'
      },
      pass_60: {
        current: '€8',
        old: '€16',
        stripeUrl: '' // Ex: 'https://buy.stripe.com/...'
      }
    }
  },

  i18n: {
    pt: {
      nav_cta: 'Garantir Passe',
      hero_badge: 'LOTE BETA ABERTO • VAGAS LIMITADAS PARA VALIDAR A PLATAFORMA',
      hero_title: 'Passe no PSM I de primeira com precisão cirúrgica — sem cair nas pegadinhas de tradução.',
      hero_subtitle:
        'O único simulador inspirado no método de prontidão do exame teórico holandês (CBR): questões situacionais baseadas 100% no Scrum Guide 2020, diagnóstico por pilar e alternância instantânea para os termos originais em Inglês.',
      hero_cta_primary: 'Garantir Passe Beta 30 Dias — R$ 25',
      hero_cta_secondary: 'Testar 10 Questões Grátis Agora',
      hero_footnote: 'Pagamento único • Sem renovação automática • Acesso imediato ao banco comentado',

      preview_label: 'PAINEL DE PRONTIDÃO (MÉTODO CBR)',
      preview_status: 'PRONTO PARA PROVA',
      preview_target: 'Corte oficial: 85%',
      preview_kpi_time: 'Tempo/questão (Meta: 45s)',
      preview_kpi_min: 'Mínimo para aprovação',

      pain_eyebrow: 'POR QUE A MAIORIA REPROVA',
      pain_title: 'Por que 90% dos simulados gratuitos não preparam você',
      pain_1_title: 'Open Assessment curto e repetitivo',
      pain_1_desc:
        'Decorar 30 perguntas gratuitas da Scrum.org não prepara você para a pressão de 80 questões situacionais em 60 minutos com nota de corte de 85%.',
      pain_2_title: 'Simulados misturam PMBOK com Scrum',
      pain_2_desc:
        'Bancos genéricos cobram termos obsoletos e práticas tradicionais como se fossem regras do Scrum Guide 2020, induzindo você ao erro.',
      pain_3_title: 'A armadilha do idioma na prova',
      pain_3_desc:
        'A prova oficial é em inglês. Traduções automáticas distorcem conceitos críticos como Accountability, Increment e Definition of Done.',

      sim_eyebrow: 'TESTE GRÁTIS SEM CADASTRO',
      sim_title: 'Experimente o Simulado Oficial agora (10 Questões)',
      sim_subtitle:
        'Responda às questões situacionais abaixo, clique em "Ver original em Inglês" quando quiser e veja a autópsia completa de cada alternativa.',

      toggle_en_show: 'Ver original em Inglês',
      toggle_en_hide: 'Ocultar original em Inglês',
      type_single: 'Escolha Única',
      type_multiple: 'Múltipla Resposta',
      type_tf: 'Verdadeiro ou Falso',
      submit_btn: 'Confirmar Resposta',
      next_btn: 'Próxima Questão →',
      finish_btn: 'Ver Meu Índice de Prontidão →',
      correct_banner: '✅ Resposta Correta!',
      incorrect_banner: '❌ Resposta Incorreta — Veja a regra do Scrum Guide:',

      res_eyebrow: 'DIAGNÓSTICO DE PRONTIDÃO (MÉTODO CBR)',
      res_target_note: 'Meta Oficial PSM I: 85%',
      res_cta_title: 'Pronto para fechar essas lacunas antes de gastar USD 200 na prova?',
      res_cta_desc:
        'Desbloqueie o banco completo comentado alternativa por alternativa, Simulado Real de 80 questões e Treino Rápido focado nos seus erros.',
      res_cta_btn: 'Desbloquear Lote Beta (R$ 25)',
      res_retry_btn: 'Refazer Teste Grátis',

      method_eyebrow: 'O MÉTODO DE PRONTIDÃO (ESTILO CBR)',
      method_title: 'Projetado para você estudar com foco total e zero perda de tempo',
      method_1_title: 'Índice de Prontidão Real',
      method_1_desc:
        'Saiba exatamente quando atingiu consistência acima de 85% nos 4 domínios antes de gastar USD 200 na taxa oficial.',
      method_2_title: 'Modo Bilíngue Inteligente (PT + EN)',
      method_2_desc:
        'Estude em português e clique em "Ver original em Inglês" em qualquer questão para treinar o vocabulário exato do exame.',
      method_3_title: 'Autópsia das Alternativas',
      method_3_desc:
        'Não mostramos apenas a resposta certa — explicamos por que cada alternativa errada é uma armadilha.',

      price_eyebrow: 'ACESSO ANTECIPADO • LOTE BETA',
      price_title: 'Sem assinatura recorrente. Pague apenas pelo tempo que precisa.',
      price_subtitle:
        'Quem estuda para o PSM I passa entre 2 e 4 semanas. Escolha seu passe único com 50% de desconto de lançamento.',
      plan_30_badge: 'MAIS ESCOLHIDO • 50% OFF BETA',
      plan_30_name: 'Passe de Acesso — 30 Dias',
      plan_30_desc: 'Ideal para preparação intensiva e aprovação rápida no PSM I.',
      plan_30_cta: 'Garantir Passe 30 Dias — R$ 25',
      plan_60_badge: 'RITMO TRANQUILO • 50% OFF BETA',
      plan_60_name: 'Passe de Acesso — 60 Dias',
      plan_60_desc: 'Para quem estuda nos finais de semana e quer margem extra.',
      plan_60_cta: 'Garantir Passe 60 Dias — R$ 40',
      price_once: 'pagamento único',

      feat_1: '✓ Banco completo de questões comentadas (Scrum Guide 2020)',
      feat_2: '✓ Simulado Real (80 questões / 60 min) + Treino Rápido nos erros',
      feat_3: '✓ Dashboard de evolução por domínio do Scrum Guide',
      feat_4: '✓ Alternância instantânea Português ↔ Inglês em todas as questões',
      feat_5: '✓ Compatível com celular, tablet e computador',
      feat_6: '✓ Zero renovação automática: você paga uma única vez',

      footer_disclaimer:
        'Plataforma independente de preparação. Não afiliada à Scrum.org. Baseada no The Scrum Guide™ 2020.',

      modal_eyebrow: 'RESERVA LOTE BETA (50% OFF)',
      modal_desc:
        'Estamos liberando os acessos do Lote Beta em ondas para garantir estabilidade máxima. Informe seu melhor e-mail para receber o link de ativação imediata:',
      modal_submit: 'Reservar Meu Passe com Desconto Beta',
      modal_success_title: '✅ Vaga garantida no Lote Beta!',
      modal_success_desc:
        'Registramos seu interesse com o desconto de 50% travado. Enviaremos seu acesso em instantes.'
    },

    en: {
      nav_cta: 'Get Beta Pass',
      hero_badge: 'EARLY ACCESS BETA • LIMITED SPOTS AT 50% OFF',
      hero_title: 'Pass your PSM I exam on the first try — know your exact Readiness Score before exam day.',
      hero_subtitle:
        'Built on the proven Dutch CBR exam-readiness methodology: situational questions strictly grounded in the Scrum Guide 2020, domain-by-domain diagnostics, and full distractor breakdowns.',
      hero_cta_primary: 'Get 30-Day Beta Pass — €5',
      hero_cta_secondary: 'Try 10 Free Sample Questions',
      hero_footnote: 'One-time payment • No recurring subscription • Instant access to full bank',

      preview_label: 'READINESS DASHBOARD (CBR METHOD)',
      preview_status: 'EXAM READY',
      preview_target: 'Passing threshold: 85%',
      preview_kpi_time: 'Pace/question (Target: 45s)',
      preview_kpi_min: 'Minimum to pass',

      pain_eyebrow: 'WHY FREE TESTS FALL SHORT',
      pain_title: "Why Free Practice Tests Aren't Enough",
      pain_1_title: 'Scrum.org Open Assessment is too short',
      pain_1_desc:
        "Memorizing 30 recurring questions won't carry you through 80 situational questions in 60 minutes with an 85% passing threshold.",
      pain_2_title: 'Outdated question banks cost you $200',
      pain_2_desc:
        'Many online dumps still test legacy terms and traditional project management anti-patterns that contradict the Scrum Guide 2020.',
      pain_3_title: 'No diagnostic of your weak domains',
      pain_3_desc:
        'Simply seeing a raw score does not tell you whether you are failing on Artifacts, Accountabilities, or Empiricism.',

      sim_eyebrow: 'FREE SAMPLE • NO SIGN-UP REQUIRED',
      sim_title: 'Test the Readiness Engine Now (10 Questions)',
      sim_subtitle:
        'Answer the situational questions below and inspect the alternative-by-alternative Scrum Guide breakdown.',

      toggle_en_show: 'Original English Mode',
      toggle_en_hide: 'Original English Active',
      type_single: 'Single Choice',
      type_multiple: 'Multiple Response',
      type_tf: 'True or False',
      submit_btn: 'Check Answer',
      next_btn: 'Next Question →',
      finish_btn: 'See My Readiness Score →',
      correct_banner: '✅ Correct Answer!',
      incorrect_banner: '❌ Incorrect — Review the Scrum Guide rule:',

      res_eyebrow: 'CBR-STYLE READINESS DIAGNOSTIC',
      res_target_note: 'Official PSM I Threshold: 85%',
      res_cta_title: 'Ready to close these gaps before booking your $200 exam attempt?',
      res_cta_desc:
        'Unlock the full curated question bank, 80-question Timed Exam Mode, and Weak-Spot Quick Drills.',
      res_cta_btn: 'Unlock Beta Pass (€5)',
      res_retry_btn: 'Retake Free Sample',

      method_eyebrow: 'THE CBR-STYLE READINESS ENGINE',
      method_title: 'Engineered for high-retention exam preparation',
      method_1_title: 'Readiness Score',
      method_1_desc:
        'Track your pass probability across all official PSM I domains before spending $200 on the exam.',
      method_2_title: 'Alternative-by-Alternative Breakdown',
      method_2_desc:
        'Understand not only why the right answer works, but why every distractor violates the Scrum Guide.',
      method_3_title: 'Exam Mode & Quick Drill',
      method_3_desc:
        'Simulate the 60-minute clock or drill only your weakest topics on mobile or desktop.',

      price_eyebrow: 'EARLY ACCESS • BETA LAUNCH',
      price_title: 'No recurring billing. Pay only for the study window you need.',
      price_subtitle:
        'Most candidates pass PSM I within 2 to 4 weeks. Grab your one-time pass at 50% off during our Beta.',
      plan_30_badge: 'MOST POPULAR • 50% OFF BETA',
      plan_30_name: '30-Day Full Access Pass',
      plan_30_desc: 'Ideal for focused preparation and passing PSM I on your first attempt.',
      plan_30_cta: 'Get 30-Day Pass — €5',
      plan_60_badge: 'EXTENDED PACE • 50% OFF BETA',
      plan_60_name: '60-Day Full Access Pass',
      plan_60_desc: 'Best if you study on weekends and want extra buffer time.',
      plan_60_cta: 'Get 60-Day Pass — €8',
      price_once: 'one-time payment',

      feat_1: '✓ Full access to the curated PSM I question bank (Scrum Guide 2020)',
      feat_2: '✓ Full 80-question Timed Exam + Weak-Spot Quick Drills',
      feat_3: '✓ Domain-level Readiness Dashboard',
      feat_4: '✓ Detailed explanations for every correct & wrong option',
      feat_5: '✓ Works seamlessly on mobile, tablet, and desktop',
      feat_6: '✓ No recurring billing: one-time pass, zero cancellation hassle',

      footer_disclaimer:
        'Independent exam preparation platform. Not affiliated with Scrum.org. Grounded in The Scrum Guide™ 2020.',

      modal_eyebrow: 'BETA PASS RESERVATION (50% OFF)',
      modal_desc:
        'We are onboarding Beta users in waves to ensure peak performance. Enter your email to receive your instant activation link at 50% off:',
      modal_submit: 'Reserve My 50% Off Beta Pass',
      modal_success_title: '✅ Beta Spot Reserved!',
      modal_success_desc:
        'Your 50% Beta discount is locked in. Check your inbox shortly for your access link.'
    }
  }
};
