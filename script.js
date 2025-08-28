const questions = [
  // 🏏 IPL Questions
  {
    question: "Who won the first IPL title in 2008?",
    options: ["CSK", "RR", "MI", "RCB"],
    answer: "RR"
  },
  {
    question: "Which player has the most runs in IPL history?",
    options: ["Rohit Sharma", "David Warner", "Virat Kohli", "Suresh Raina"],
    answer: "Virat Kohli"
  },
  {
    question: "Who has taken the most wickets in IPL history?",
    options: ["Lasith Malinga", "Dwayne Bravo", "Yuzvendra Chahal", "Amit Mishra"],
    answer: "Yuzvendra Chahal"
  },
  {
    question: "Which team has won the most IPL titles till 2024?",
    options: ["MI", "CSK", "KKR", "SRH"],
    answer: "MI"
  },
  {
    question: "Who hit the fastest century in IPL history?",
    options: ["Chris Gayle", "AB de Villiers", "David Warner", "Virat Kohli"],
    answer: "Chris Gayle"
  },
  {
    question: "Which player has the highest individual score in IPL?",
    options: ["Chris Gayle", "Brendon McCullum", "Virat Kohli", "AB de Villiers"],
    answer: "Chris Gayle"
  },
  {
    question: "Who was the first uncapped player to win the Orange Cap?",
    options: ["Shaun Marsh", "Ruturaj Gaikwad", "Devdutt Padikkal", "Ishan Kishan"],
    answer: "Shaun Marsh"
  },
  {
    question: "Who bowled the first ball in IPL history?",
    options: ["Praveen Kumar", "Zaheer Khan", "Sreesanth", "Ashish Nehra"],
    answer: "Praveen Kumar"
  },
  {
    question: "Who was the first batsman to face a ball in IPL?",
    options: ["Brendon McCullum", "Sourav Ganguly", "Virender Sehwag", "Gautam Gambhir"],
    answer: "Sourav Ganguly"
  },
  {
    question: "Which team did Gujarat Titans beat in IPL 2022 final?",
    options: ["CSK", "RCB", "RR", "MI"],
    answer: "RR"
  },

  // 🏏 International Cricket Questions
  {
    question: "Who won the first ICC Cricket World Cup in 1975?",
    options: ["India", "Australia", "West Indies", "England"],
    answer: "West Indies"
  },
  {
    question: "Who has scored the most runs in international cricket?",
    options: ["Virat Kohli", "Ricky Ponting", "Jacques Kallis", "Sachin Tendulkar"],
    answer: "Sachin Tendulkar"
  },
  {
    question: "Which bowler has taken the most Test wickets?",
    options: ["Shane Warne", "Anil Kumble", "Muttiah Muralitharan", "James Anderson"],
    answer: "Muttiah Muralitharan"
  },
  {
    question: "Who won the ICC World Cup 2011?",
    options: ["India", "Sri Lanka", "Australia", "Pakistan"],
    answer: "India"
  },
  {
    question: "Who scored the first double century in ODIs?",
    options: ["Virender Sehwag", "Sachin Tendulkar", "Rohit Sharma", "Chris Gayle"],
    answer: "Sachin Tendulkar"
  },
  {
    question: "Which country hosted the 2019 Cricket World Cup?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "England"
  },
  {
    question: "Who was the captain of India in the 2007 T20 World Cup?",
    options: ["MS Dhoni", "Yuvraj Singh", "Virender Sehwag", "Rahul Dravid"],
    answer: "MS Dhoni"
  },
  {
    question: "Who hit six sixes in an over in T20 World Cup 2007?",
    options: ["Yuvraj Singh", "Chris Gayle", "MS Dhoni", "AB de Villiers"],
    answer: "Yuvraj Singh"
  },
  {
    question: "Which team won the ICC World Cup 2023?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia"
  },
  {
    question: "Who has the fastest century in ODIs?",
    options: ["AB de Villiers", "Corey Anderson", "Shahid Afridi", "Glenn Maxwell"],
    answer: "AB de Villiers"
  },

 
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultElement.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(button, currentQuestion.answer));
    optionsElement.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  optionsElement.innerHTML = "";
}

function selectAnswer(selectedButton, correctAnswer) {
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(button => {
    button.disabled = true;
    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("wrong");
    }
  });

  if (selectedButton.textContent === correctAnswer) {
    score++;
  }

  nextButton.style.display = "block";
}

function showResult() {
  questionElement.textContent = "";
  optionsElement.innerHTML = "";
  resultElement.classList.remove("hidden");
  resultElement.textContent = `🎉 You scored ${score} out of ${questions.length}!`;
  nextButton.textContent = "Restart";
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else if (nextButton.textContent === "Restart") {
    startQuiz();
    nextButton.textContent = "Next";
  } else {
    showResult();
  }
});

startQuiz();
