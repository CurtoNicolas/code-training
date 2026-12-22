import { useState, useEffect, useCallback } from "react";
import { getRandomQuestion } from "./engine/questionEngine.js";
import allQuestions from "./data/index.js";
import "./styles/App.css";

function App() {
  // Estados del entrenamiento
  const [currentQuestion, setCurrentQuestion] = useState(
    () => getRandomQuestion(allQuestions)
  );

  const [usedIds, setUsedIds] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Estados de estadísticas
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [incorrectAnswers, setIncorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = allQuestions.length;

  // Validación de respuesta
  const isCorrect =
    selectedAnswer !== null &&
    selectedAnswer === currentQuestion.correctAnswer;

  // Registro de respuesta
  function handleAnswer(index) {
    if (selectedAnswer !== null || isFinished) {
      return;
    }

    setSelectedAnswer(index);

    if (index === currentQuestion.correctAnswer) {
      setCorrectAnswers((prev) => prev + 1);
    } else {
      setIncorrectAnswers((prev) => prev + 1);
    }
  }

  // Siguiente pregunta
  const handleNextQuestion = useCallback(() => {
    const updatedIds = [...usedIds, currentQuestion.id];

    if (updatedIds.length >= totalQuestions) {
      setIsFinished(true);
      setSelectedAnswer(null);
      return;
    }

    const nextQuestion = getRandomQuestion(
      allQuestions,
      updatedIds
    );

    setUsedIds(updatedIds);
    setCurrentQuestion(nextQuestion);
    setSelectedAnswer(null);
  }, [usedIds, currentQuestion, totalQuestions]);

  // Avance automático
  useEffect(() => {
    if (!isCorrect || isFinished) {
      return;
    }

    const timer = setTimeout(() => {
      handleNextQuestion();
    }, 1500);

    return () => clearTimeout(timer);
  }, [isCorrect, isFinished, handleNextQuestion]);

  // Reinicio del entrenamiento
  function handleRestart() {
    setUsedIds([]);
    setSelectedAnswer(null);
    setCorrectAnswers(0);
    setIncorrectAnswers(0);
    setIsFinished(false);
    setCurrentQuestion(getRandomQuestion(allQuestions));
  }

  // Pantalla final
  if (isFinished) {
    return (
      <main className="app">
        <section className="quiz-container">

          <header className="quiz-header">
            <h1 className="quiz-logo">
              <span className="logo-icon">{"</>"}</span>
              <span className="logo-text">CODE TRAINING</span>
            </h1>
          </header>

          <div className="final-screen">

            <h2 className="final-title">
              ¡Entrenamiento finalizado!
            </h2>

            <p className="final-description">
              Completaste las {totalQuestions} preguntas.
            </p>

            <div className="stats-container">

              <div className="stat-card stat-correct">
                <span className="stat-label">
                  Respuestas correctas
                </span>

                <span className="stat-value">
                  {correctAnswers}
                  <span className="stat-total">
                    /{totalQuestions}
                  </span>
                </span>
              </div>

              <div className="stat-card stat-incorrect">
                <span className="stat-label">
                  Respuestas incorrectas
                </span>

                <span className="stat-value">
                  {incorrectAnswers}
                  <span className="stat-total">
                    /{totalQuestions}
                  </span>
                </span>
              </div>

            </div>

            <button
              className="next-button"
              onClick={handleRestart}
            >
              Reiniciar
            </button>

          </div>

        </section>
      </main>
    );
  }

  // Pantalla de entrenamiento
  return (
    <main className="app">
      <section className="quiz-container">

        {/* Encabezado */}
        <header className="quiz-header">
          <h1 className="quiz-logo">
            <span className="logo-icon">{"</>"}</span>
            <span className="logo-text">CODE TRAINING</span>
          </h1>
        </header>

        {/* Tecnología */}
        <div className="quiz-info">
          <span className="language-badge">
            {currentQuestion.language}
          </span>
        </div>

        {/* Fragmento de código */}
        <div className="code-container">
          <pre className="code-block">
            <code>{currentQuestion.code}</code>
          </pre>
        </div>

        {/* Pregunta */}
        <h2 className="quiz-question">
          {currentQuestion.question}
        </h2>

        {/* Opciones */}
        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${
                selectedAnswer !== null
                  ? index === currentQuestion.correctAnswer
                    ? "option-correct"
                    : index === selectedAnswer
                      ? "option-incorrect"
                      : ""
                  : ""
              }`}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
            >
              <span className="option-indicator"></span>
              <span className="option-text">
                {option}
              </span>
            </button>
          ))}
        </div>

        {/* Resultado y explicación */}
        {selectedAnswer !== null && (
          <div className="quiz-result">

            <div
              className={`feedback ${
                isCorrect
                  ? "feedback-success"
                  : "feedback-error"
              }`}
            >
              <h3 className="feedback-title">
                {isCorrect ? "¡Correcto!" : "Incorrecto"}
              </h3>

              <p className="feedback-explanation">
                {currentQuestion.explanation}
              </p>
            </div>

            {!isCorrect && (
              <button
                className="next-button"
                onClick={handleNextQuestion}
              >
                {usedIds.length === totalQuestions - 1
                  ? "Ver resultados →"
                  : "Siguiente pregunta →"}
              </button>
            )}

          </div>
        )}

      </section>
    </main>
  );
}

export default App;