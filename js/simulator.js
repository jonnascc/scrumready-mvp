/**
 * ScrumReady Exam & Readiness Engine
 * - Gerencia estado da sessão de simulado
 * - Valida single_choice, multiple_choice (com required_selections) e true_false
 * - Calcula métricas por domínio estilo CBR
 */
class ReadinessSimulator {
  constructor(questions, sampleSize = 10) {
    this.allQuestions = questions;
    this.sampleSize = Math.min(sampleSize, questions.length);
    this.reset();
  }

  reset() {
    this.sessionQuestions = this.allQuestions.slice(0, this.sampleSize);
    this.currentIndex = 0;
    this.selectedOptions = new Set();
    this.isAnswered = false;
    this.results = []; // { questionId, domain, isCorrect }
  }

  getCurrentQuestion() {
    return this.sessionQuestions[this.currentIndex];
  }

  getRequiredCount(question) {
    if (question.type === 'multiple_choice') {
      return question.required_selections || question.correct_options.length;
    }
    return 1;
  }

  toggleOption(optionId) {
    if (this.isAnswered) return;

    const q = this.getCurrentQuestion();
    const required = this.getRequiredCount(q);

    if (required === 1) {
      this.selectedOptions.clear();
      this.selectedOptions.add(optionId);
    } else {
      if (this.selectedOptions.has(optionId)) {
        this.selectedOptions.delete(optionId);
      } else if (this.selectedOptions.size < required) {
        this.selectedOptions.add(optionId);
      }
    }
  }

  canSubmit() {
    if (this.isAnswered) return false;
    const q = this.getCurrentQuestion();
    const required = this.getRequiredCount(q);
    return this.selectedOptions.size === required;
  }

  submitAnswer() {
    if (!this.canSubmit()) return null;

    const q = this.getCurrentQuestion();
    const chosen = Array.from(this.selectedOptions).sort();
    const expected = [...q.correct_options].sort();

    const isCorrect =
      chosen.length === expected.length &&
      chosen.every((val, idx) => val === expected[idx]);

    this.isAnswered = true;
    this.results.push({
      questionId: q.id,
      domain: q.domain,
      isCorrect
    });

    return {
      isCorrect,
      chosen,
      expected
    };
  }

  nextQuestion() {
    if (this.currentIndex + 1 < this.sessionQuestions.length) {
      this.currentIndex += 1;
      this.selectedOptions.clear();
      this.isAnswered = false;
      return true;
    }
    return false;
  }

  getReadinessReport() {
    const total = this.results.length;
    const correctCount = this.results.filter((r) => r.isCorrect).length;
    const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const domainLabels = {
      understanding_and_applying_scrum: 'Understanding & Applying Scrum',
      developing_people_and_teams: 'Developing People & Teams',
      managing_products_with_agility: 'Managing Products with Agility',
      scaling_and_nexus: 'Scaling & Nexus'
    };

    const grouped = {};
    this.results.forEach((item) => {
      if (!grouped[item.domain]) {
        grouped[item.domain] = {
          key: item.domain,
          label: domainLabels[item.domain] || item.domain,
          total: 0,
          correct: 0
        };
      }
      grouped[item.domain].total += 1;
      if (item.isCorrect) grouped[item.domain].correct += 1;
    });

    const domains = Object.values(grouped).map((d) => ({
      ...d,
      pct: Math.round((d.correct / d.total) * 100)
    }));

    return {
      total,
      correctCount,
      scorePct,
      isPassing: scorePct >= APP_CONFIG.passingScorePct,
      domains
    };
  }
}
