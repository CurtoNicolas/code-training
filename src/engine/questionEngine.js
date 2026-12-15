export function getRandomQuestion(questions, usedIds = []) {
  const availableQuestions = questions.filter(
    question => !usedIds.includes(question.id)
  );

  if (availableQuestions.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(
    Math.random() * availableQuestions.length
  );

  return availableQuestions[randomIndex];
}