import { useState } from "react";
import { getRandomQuestion } from "./engine/questionEngine.js";
import allQuestions from "./data/index.js";
import "./styles/App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(() =>
    getRandomQuestion(allQuestions),
  );

  const [usedIds, setUsedIds] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const isCorrect =
    selectedAnswer !== null && selectedAnswer === currentQuestion.correctAnswer;

  function handleAnswer(index) {
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(index);
  }

  function handleNextQuestion() {
    const updatedIds = [...usedIds, currentQuestion.id];

    const nextQuestion = getRandomQuestion(allQuestions, updatedIds);

    if (nextQuestion === null) {
      setUsedIds([]);
      setCurrentQuestion(getRandomQuestion(allQuestions));
    } else {
      setUsedIds(updatedIds);
      setCurrentQuestion(nextQuestion);
    }

    setSelectedAnswer(null);
  }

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
          <span className="language-badge">{currentQuestion.language}</span>
        </div>

        {/* Fragmento de código */}
        <div className="code-container">
          <pre className="code-block">
            <code>{currentQuestion.code}</code>
          </pre>
        </div>

        {/* Pregunta */}
        <h2 className="quiz-question">{currentQuestion.question}</h2>

        {/* Opciones de respuesta */}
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
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>

        {/* Resultado y explicación */}
        {selectedAnswer !== null && (
          <div className="quiz-result">
            <div
              className={`feedback ${
                isCorrect ? "feedback-success" : "feedback-error"
              }`}
            >
              <h3 className="feedback-title">
                {isCorrect ? "¡Correcto!" : "Incorrecto"}
              </h3>

              <p className="feedback-explanation">
                {currentQuestion.explanation}
              </p>
            </div>

            <button className="next-button" onClick={handleNextQuestion}>
              Siguiente pregunta →
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
