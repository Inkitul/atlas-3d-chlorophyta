import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { GLOSSARY_TERMS } from '../data';

export default function QuizPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [warning, setWarning] = useState('');

  const handleSelect = (questionId, optionId) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    if (warning) setWarning('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < QUIZ_QUESTIONS.length) {
      setWarning(
        `Responda às ${QUIZ_QUESTIONS.length} questões antes de finalizar. Você respondeu ${answeredCount} de ${QUIZ_QUESTIONS.length}.`
      );
      return;
    }
    setWarning('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setWarning('');
  };

  const score = QUIZ_QUESTIONS.reduce(
    (acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0),
    0
  );

  const getFeedbackMessage = () => {
    if (score === 6) return 'Excelente! Você acertou todas as questões e dominou os níveis morfológicos.';
    if (score >= 4) return 'Muito bem! Você demonstrou bom domínio sobre a morfologia das algas verdes.';
    if (score >= 2) return 'Bom esforço! Revise as respostas reveladas abaixo e explore os modelos 3D no Atlas.';
    return 'Continue estudando! Consulte as fichas e os modelos 3D do Atlas e tente novamente.';
  };

  return (
    <div className="quiz-page">
      <div className="container">
        <header className="quiz-header">
          <span className="mono-label section-kicker">Atividade de Fixação</span>
          <h1 className="section-title">Quiz de Morfologia das Algas Verdes</h1>
          <p className="section-desc">
            Responda às seis questões sobre os níveis de organização morfológica de{' '}
            <span className="scientific-name">Chlorella</span>,{' '}
            <span className="scientific-name">Chlamydomonas</span>,{' '}
            <span className="scientific-name">Volvox</span>,{' '}
            <span className="scientific-name">Spirogyra</span>,{' '}
            <span className="scientific-name">Caulerpa</span> e{' '}
            <span className="scientific-name">Ulva</span>. Ao finalizar, o gabarito completo com
            explicações será revelado.
          </p>
        </header>

        <form className="glass-panel quiz-card" onSubmit={handleSubmit}>
          <div className="quiz-questions">
            {QUIZ_QUESTIONS.map((q) => {
              const userChoice = answers[q.id];
              const isCorrect = userChoice === q.correct;
              const correctOption = q.options.find((o) => o.id === q.correct);

              return (
                <fieldset
                  key={q.id}
                  className={`quiz-question ${
                    submitted ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
                  }`}
                >
                  <legend className="quiz-q-title">
                    <span className="quiz-q-num">0{q.number}</span>
                    <span>{q.question}</span>
                  </legend>

                  <div className="quiz-options">
                    {q.options.map((opt) => {
                      const isChecked = userChoice === opt.id;
                      const isRightOpt = submitted && opt.id === q.correct;
                      const isWrongPicked = submitted && isChecked && opt.id !== q.correct;

                      return (
                        <label
                          key={opt.id}
                          className={`quiz-option ${isChecked ? 'selected' : ''} ${
                            isRightOpt ? 'reveal-correct' : ''
                          } ${isWrongPicked ? 'reveal-wrong' : ''}`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.id}
                            checked={isChecked}
                            disabled={submitted}
                            onChange={() => handleSelect(q.id, opt.id)}
                          />
                          <span className="quiz-opt-letter">{opt.id.toUpperCase()})</span>
                          <span className="quiz-opt-text">{opt.label}</span>

                          {isRightOpt && (
                            <span className="quiz-opt-status correct">
                              <CheckCircle2 size={15} /> Correta
                            </span>
                          )}
                          {isWrongPicked && (
                            <span className="quiz-opt-status wrong">
                              <XCircle size={15} /> Sua escolha
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className={`quiz-reveal-box ${isCorrect ? 'correct' : 'wrong'}`}>
                      <strong>
                        {isCorrect
                          ? 'Resposta correta!'
                          : `Resposta correta: ${correctOption.id.toUpperCase()}) ${correctOption.label}`}
                      </strong>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>

          {warning && (
            <div className="quiz-warning" role="alert">
              {warning}
            </div>
          )}

          {submitted && (
            <div className="quiz-score-banner" role="status" aria-live="polite">
              <div>
                <span className="mono-label">Resultado Final</span>
                <h2>
                  Você acertou {score} de {QUIZ_QUESTIONS.length} questões
                </h2>
                <p>{getFeedbackMessage()}</p>
              </div>
              <div className="quiz-score-circle">
                <span>{Math.round((score / QUIZ_QUESTIONS.length) * 100)}%</span>
              </div>
            </div>
          )}

          <div className="quiz-actions">
            {!submitted ? (
              <button key="submit-quiz" type="submit" className="btn-primary">
                <ClipboardCheck size={17} />
                <span>Finalizar e revelar respostas</span>
              </button>
            ) : (
              <button
                key="reset-quiz"
                type="button"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  handleReset();
                }}
              >
                <RotateCcw size={16} />
                <span>Refazer atividade</span>
              </button>
            )}

            {!submitted && Object.keys(answers).length > 0 && (
              <button type="button" className="mini-link-btn" onClick={handleReset}>
                Limpar respostas
              </button>
            )}
          </div>
        </form>

        {/* Glossário de Ficologia para consulta rápida */}
        <section className="glossary-section" aria-label="Glossário de Ficologia">
          <div className="section-header" style={{ marginBottom: '1.35rem' }}>
            <span className="mono-label section-kicker">Apoio ao Estudo</span>
            <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
              Glossário de Ficologia
            </h2>
          </div>

          <div className="glossary-grid">
            {GLOSSARY_TERMS.map((item) => (
              <article key={item.term} className="glossary-card">
                <h3>{item.term}</h3>
                <p>{item.definition}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
