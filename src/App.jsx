import { useState } from "react";
import { getRandomQuestion } from "./engine/questionEngine.js";
import allQuestions from "./data/index.js";
import "./styles/App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(
    () => getRandomQuestion(allQuestions)
  );

  const [usedIds, setUsedIds] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const isCorrect =
    selectedAnswer !== null &&
    selectedAnswer === currentQuestion.correctAnswer;

  function handleAnswer(index) {
    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(index);
  }

  function handleNextQuestion() {
    const updatedIds = [...usedIds, currentQuestion.id];

    const nextQuestion = getRandomQuestion(
      allQuestions,
      updatedIds
    );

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
    <main>
      <h1>CODE TRAINING</h1>

      <p>{currentQuestion.language}</p>
      <pre>{currentQuestion.code}</pre>
      <h2>{currentQuestion.question}</h2>

      <div>
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            disabled={selectedAnswer !== null}
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer !== null && (
        <div>
          <p>{isCorrect ? "Correcto" : "Incorrecto"}</p>

          <p>{currentQuestion.explanation}</p>

          <button onClick={handleNextQuestion}>
            Siguiente pregunta
          </button>
        </div>
      )}
    </main>
  );
}

export default App;