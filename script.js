let questions = [
    {
        q: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: 1
    },
    {
        q: "Capital of India?",
        options: ["Chennai", "Delhi", "Mumbai", "Kolkata"],
        answer: 1
    },
    {
        q: "HTML stands for?",
        options: ["Hyper Text Markup Language", "High Text Machine", "Hyper Tool", "None"],
        answer: 0
    }
];

let current = 0;
let score = 0;
let selected = -1;
let time = 10;
let timer;

function loadQuestion() {
    selected = -1;
    time = 10;
    document.getElementById("timer").innerText = "Time: " + time;

    document.getElementById("question").innerText = questions[current].q;

    let optionsHTML = "";
    questions[current].options.forEach((opt, i) => {
        optionsHTML += `<button onclick="selectOption(${i})">${opt}</button><br>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;

    startTimer();
}

function selectOption(i) {
    selected = i;
}

function nextQuestion() {
    if (selected === questions[current].answer) {
        score++;
    }

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    let percentage = (score / questions.length) * 100;

    document.getElementById("quizBox").innerHTML = "Quiz Finished!";
    document.getElementById("result").innerText =
        "Score: " + score + " | " + percentage + "%";
}

function startTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Time: " + time;

        if (time === 0) {
            nextQuestion();
        }
    }, 1000);
}

loadQuestion();