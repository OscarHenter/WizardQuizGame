import { onCorrectAnswer, onWrongAnswer } from "./game.js";


const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink and Text Markup Line"
    ],
    correct: 0
  },
  {
    question: "Which tag runs JavaScript?",
    answers: ["<js>", "<script>", "<code>", "<run>"],
    correct: 1
  },
  {
    question: "Which CSS property changes text color?",
    answers: ["font-color", "text-color", "color", "background"],
    correct: 2
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Colorful Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Sheets"
    ],
    correct: 2
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: ["class", "style", "font", "styles"],
    correct: 1
  },
  {
    question: "What is the exact behavior of the inert attribute when applied to an HTML element?",
    answers: [
      "It hides the element visually like display: none without affecting keyboard focus",
      "It prevents form submission inside the element while keeping links clickable",
      "It blocks user input and focus on the element and its descendants and hides them from assistive technologies",
      "It makes the element read-only for screen readers while keeping mouse clicks active"
      
    ],
    correct: 2
  },
  {
    question: "How is CSS specificity calculated when using :where() vs. :is()?",
    answers: [
      "Both always have a specificity of 0",
      ":where() takes the highest specificity of its arguments; :is() always has a specificity of 0",
      ":where() always has a specificity of 0; :is() takes the specificity of its most specific argument",
      "Both take the lowest specificity among their arguments"
    ],
    correct: 2
  },
  {
    question: "What is the specificity value of `:where(#header .nav > li)` in CSS?",
    answers: ["0,0,0,0", "0,0,1,0", "0,0,1,1", "0,1,0,0"],
    correct: 0
  },
  {
    question: "What does the following JavaScript expression evaluate to: [] == ![]",
    answers: ["true", "false", "typeError", "undefined"],
    correct: 0
  },
  {
    question: "What does `0.1 + 0.2 === 0.3` evaluate to in JavaScript?",
    answers: ["true", "false", "typeError", "undefined"],
    correct: 1
  }
];


let currentQuestion = 0;
let score = 0;
let answered = false;


const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");

const bgButton = document.getElementById("bg-button");

  bgButton.addEventListener("click", () => {
  document.body.classList.toggle("active-bg");
});


function loadQuestion() {
  answered = false;
  answersEl.innerHTML = "";

  let q = questions[currentQuestion];

  questionEl.textContent = q.question;


  for (let i = 0; i < q.answers.length; i++) {
    let btn = document.createElement("button");
    btn.textContent = q.answers[i];

    btn.onclick = function() {

    
      if (answered) {
        return;
      }

      answered = true;

     
      if (i === q.correct) {
        score = score + 1;
        btn.style.backgroundColor = "green";
        onCorrectAnswer();
      } else {
        btn.style.backgroundColor = "red";
        onWrongAnswer();
      }

    
      setTimeout(goToNext, 1000);
    };

    answersEl.appendChild(btn);
  }
}



function goToNext() {
  currentQuestion = currentQuestion + 1;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    answersEl.innerHTML = "";
    questionEl.textContent = "Quiz finished!";

    const resultBtn = document.createElement("button");
    resultBtn.textContent = "Se resultat";

    resultBtn.onclick = function() {
      answersEl.innerHTML = "";

      let percentage = (score / questions.length) * 100;

      const result = document.createElement("p");

      result.textContent = "Du fick " + score + " rätt av " + questions.length + " frågor. ";

      if (percentage < 50) {
        result.textContent += " Underkänt!";
        result.classList.add("fail");
        result.style.color = "red";
        result.style.fontWeight = "bold";
        result.style.border = "2px solid red";
        result.style.backgroundColor = "lightcoral";
        result.style.borderRadius = "5px";
        result.style.display = "block";
        result.style.width = "fit-content";
        result.style.margin = "0 auto";

      } 
      else if (percentage <= 75) {
        result.textContent += " Helt okej!";
        result.classList.add("mid");
        result.style.color = "orange";
        result.style.fontWeight = "bold";
        result.style.border = "2px solid orange";
        result.style.backgroundColor = "lightyellow";
      } 
      else {
        result.textContent += " Suveränt!";
        result.classList.add("good");
        result.style.color = "green";
        result.style.fontWeight = "bold";
        result.style.border = "2px solid green";
        result.style.backgroundColor = "lightgreen";
      }

      questionEl.textContent = "Ditt resultat";
      answersEl.appendChild(result);
      };

      answersEl.appendChild(resultBtn);
}
}



loadQuestion();
