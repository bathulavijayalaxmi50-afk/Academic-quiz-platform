
const questions = [
    {
        question: "1. What is the capital of India?",
        choices: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
        answer: "Delhi"
    },
    {
        question: "2. Which language is used for web development?",
        choices: ["HTML", "Python", "C", "Java"],
        answer: "HTML"
    },
    {
        question: "3. What does CSS stand for?",
        choices: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "4. Which planet is known as the Red Planet?",
        choices: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "5. Which is the largest ocean?",
        choices: [
            "Indian Ocean",
            "Atlantic Ocean",
            "Pacific Ocean",
            "Arctic Ocean"
        ],
        answer: "Pacific Ocean"
    }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    document.getElementById("progress").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("progress-fill").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.choices.forEach(choice => {
        optionsDiv.innerHTML += `
            <label class="option">
                <input type="radio" name="answer" value="${choice}">
                ${choice}
            </label>
        `;
    });

    document.getElementById("message").innerText = "";
}

function nextQuestion() {
    const selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        document.getElementById("message").innerText =
            "Please select an answer!";
        return;
    }

    if (selected.value === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question").style.display = "none";
    document.getElementById("options").style.display = "none";
    document.getElementById("progress").style.display = "none";
    document.querySelector(".progress-bar").style.display = "none";
    document.getElementById("nextBtn").style.display = "none";

    document.getElementById("result").style.display = "block";

    document.getElementById("score").innerText =
        `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("question").style.display = "block";
    document.getElementById("options").style.display = "block";
    document.getElementById("progress").style.display = "block";
    document.querySelector(".progress-bar").style.display = "block";
    document.getElementById("nextBtn").style.display = "inline-block";

    document.getElementById("result").style.display = "none";

    showQuestion();
}

showQuestion();
