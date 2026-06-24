const questions = [
{
    question: "What does HTML stand for?",
    answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "High Text Machine Language", correct: false },
        { text: "Hyper Transfer Markup Language", correct: false },
        { text: "Home Tool Markup Language", correct: false }
    ]
},
{
    question: "Which language is used for styling web pages?",
    answers: [
        { text: "HTML", correct: false },
        { text: "CSS", correct: true },
        { text: "Java", correct: false },
        { text: "Python", correct: false }
    ]
},
{
    question: "Which language is used for web interactivity?",
    answers: [
        { text: "JavaScript", correct: true },
        { text: "C++", correct: false },
        { text: "Java", correct: false },
        { text: "Python", correct: false }
    ]
}
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

function showQuestion() {
    answersElement.innerHTML = "";

    let q = questions[currentQuestion];
    questionElement.innerText = q.question;

    q.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;

        button.addEventListener("click", () => {
            if (answer.correct) {
                score++;
            }

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showScore();
            }
        });

        answersElement.appendChild(button);
    });
}

function showScore() {
    questionElement.innerText = "Quiz Completed!";
    answersElement.innerHTML = "";
    nextButton.style.display = "none";
    scoreElement.innerText =
        "Your Score: " + score + "/" + questions.length;
}

showQuestion();