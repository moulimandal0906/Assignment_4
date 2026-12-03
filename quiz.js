// Array of quiz questions and answers
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which language runs in the browser? (hint: starts with J)", answer: "javascript" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does HTML stand for? (Hyper Text ____ Language)", answer: "markup" }
];

// Function that runs the whole quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt(`Q${i + 1}. ${quizQuestions[i].question}`);

    // Cancel dabaya to null aata hai, isliye empty string bana do
    const cleanedAnswer = (userAnswer || "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

runQuiz();