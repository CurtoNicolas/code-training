import allQuestions from "./data/index.js";
import "./styles/App.css";

function App() {
  const currentQuestion = allQuestions[0];

  return (
    <main>
      <h1>CODE TRAINING</h1>
      <p>{currentQuestion.language}</p>
      <pre>{currentQuestion.code}</pre>
      <h2>{currentQuestion.question}</h2>

      <div>
        {currentQuestion.options.map((option, index) => (
          <button key={index}>{option}</button>
        ))}
      </div>
    </main>
  );
}

export default App;
