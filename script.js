// Array of quiz questions, each with the question text, possible answers, and the index of the correct answer.
const questions = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Display Object Management", "Digital Ordinance Model"],
    answer: 0
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    answer: 3
  },
  {
    question: "Which method is used to write content in the browser?",
    options: ["document.write()", "console.log()", "window.alert()", "document.alert()"],
    answer: 0
  },
  {
    question: "What is the result of 2 + '2' in JavaScript?",
    options: ["4", "22", "NaN", "undefined"],
    answer: 1
  },
  {
    question: "How do you create a function in JavaScript?",
    options: ["function myFunc()", "create.myFunc()", "function:myFunc()", "func myFunc()"],
    answer: 0
  },
  {
    question: "Which operator is used for strict equality?",
    options: ["==", "===", "!=", "="],
    answer: 1
  },
  {
    question: "How can you convert a string to an integer?",
    options: ["parseInt()", "parse()", "Number.parseInt()", "Both A and C"],
    answer: 3
  },
  {
    question: "Which array method removes the last element?",
    options: ["pop()", "push()", "shift()", "splice()"],
    answer: 0
  },
  {
    question: "What is an IIFE in JavaScript?",
    options: ["A variable", "An event", "Immediately Invoked Function Expression", "A loop"],
    answer: 2
  },
  {
    question: "Which symbol is used to access properties in objects?",
    options: [".", "#", "$", "@@"],
    answer: 0
  }
];
// Track the current question number, user's score, and store user's selected answers (initially none).
let currentIndex = 0;
let score = 0;
let selectedAnswers = Array(questions.length).fill(null);

// Get references to HTML elements for displaying questions, options, navigation buttons, results, and score.
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const showResultBtn = document.getElementById("show-result-btn");
const resultContainer = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const questionNumber = document.getElementById("question-number");

// Load and display the current question and clear previous options.
function loadQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.question;
  questionNumber.textContent = `Question ${index + 1} of ${questions.length}`;
  optionsContainer.innerHTML = "";
// Create and display buttons for each answer option, disable if already answered, and add click event to handle selection.
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.disabled = selectedAnswers[index] !== null;
    btn.addEventListener("click", () => handleAnswer(i, btn));
    optionsContainer.appendChild(btn);
  });
// Update navigation buttons and show feedback if the question has been answered.
  updateNavButtons();
  if (selectedAnswers[index] !== null) {
    showAnswerFeedback(index);
  }
}
// Save the user's selected answer and get the correct answer for the current question.
function handleAnswer(selected, btn) {
  const correct = questions[currentIndex].answer;
  selectedAnswers[currentIndex] = selected;

// Mark the clicked option as selected and disable all option buttons to prevent further clicks.
  btn.classList.add("selected");

  Array.from(optionsContainer.children).forEach((button, idx) => {
    button.disabled = true;
// Check each option to mark it correct or incorrect, update score if answer is right, and control navigation buttons based on progress.
    if (idx === correct) {
      button.classList.add("correct");
    }

    if (idx === selected && idx !== correct) {
      button.classList.add("incorrect");
    }
  });

  if (selected === correct) score++;

  if (currentIndex === questions.length - 1) {
    showResultBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
  } else {
    nextBtn.disabled = false;
  }
}
// Show feedback by identifying the correct answer and the user's selected answer for a given question index.
function showAnswerFeedback(index) {
  const correct = questions[index].answer;
  const selected = selectedAnswers[index];
// Disable all option buttons and highlight the correct answer and any wrong selected answer.
  Array.from(optionsContainer.children).forEach((button, idx) => {
    button.disabled = true;
    if (idx === correct) button.classList.add("correct");
    if (idx === selected && idx !== correct) button.classList.add("incorrect");
  });
}
// Reset navigation buttons visibility: show Prev and Next, hide Show Result button.
function updateNavButtons() {
  prevBtn.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  showResultBtn.classList.add("hidden");

  // Disable "Previous" on first question
  prevBtn.disabled = currentIndex === 0;

  // Disable the "Next" button if the current question hasn't been answered
  nextBtn.disabled = selectedAnswers[currentIndex] === null;

  // If on the last question, hide the Next button and show the Show Result button.
  if (currentIndex === questions.length - 1) {
    nextBtn.classList.add("hidden");
    showResultBtn.classList.remove("hidden");
  }
}
// When Next button is clicked, go to the next question if not at the end, and load it.
nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion(currentIndex);
  }
});
// When Previous button is clicked, go to the previous question if not at the first, and load it.
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion(currentIndex);
  }
});
// When Show Result button is clicked, clear the question and options from the screen.
showResultBtn.addEventListener("click", () => {
  questionText.textContent = "";
  optionsContainer.innerHTML = "";

  // Hide navigation buttons
  nextBtn.classList.add("hidden");
  prevBtn.classList.add("hidden");
  showResultBtn.classList.add("hidden");

  // Show result container
  resultContainer.classList.remove("hidden");
// Show a congratulatory message if score is 7 or higher, otherwise show a low score message; update restart button text accordingly.
  if (score >= 7) {
    scoreText.textContent = ` Congratulations! You scored ${score} out of ${questions.length}`;
    restartBtn.textContent = "Restart Quiz";
  } else {
    scoreText.textContent = ` Low Score. You scored ${score} out of ${questions.length}`;
    restartBtn.textContent = "Try Again";
  }
});
// Reset quiz state: set index and score to 0, clear selected answers, hide result view, show navigation, and reload the first question.
restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  selectedAnswers.fill(null);
  resultContainer.classList.add("hidden");
  document.querySelector(".navigation").classList.remove("hidden");
  loadQuestion(currentIndex);
});
// When the page loads, initialize the quiz by loading the first question.
window.addEventListener("load", () => {
  loadQuestion(currentIndex);
});