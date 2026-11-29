"use strict";
const getElement = selector => document.querySelector(selector);
const QUESTIONS_PER_ROUND= 10;
let activeQuestions= [];
let currentQuestionIndex= 0;
let score = 0;

const questionCounter = getElement("#question-counter");
const liveScore = getElement("#live-score");
const progressFill = getElement("#progress-fill");
const questionImage = getElement("#question-image");
const questionText = getElement("#question-text");
const optionsContainer = getElement("#options-container");
const feedbackMessage = getElement("#feedback-message");

function loadQuestions() {
    return [...TRIVIA_QUESTIONS];
}

function shuffleArray(array) {
    const shuffled= [...array];
    for (let i= shuffled.length - 1; i > 0; i--) {
        const randomIndex= Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[randomIndex]]= [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled;
}

function renderQuestion(questionObj, index, total) {
    questionCounter.textContent = `Question ${index + 1} of ${total}`;
    liveScore.textContent = `Score: ${score}`;
    if (progressFill) {
        const progressPercent = ((index + 1) / total) * 100;
        progressFill.style.width = `${progressPercent}%`;
    }
    questionImage.src = questionObj.imageUrl;
    questionImage.alt = questionObj.imageAlt;
    questionText.textContent = questionObj.question;
    optionsContainer.innerHTML = "";
    feedbackMessage.textContent = "";
    feedbackMessage.className = "feedback";

    questionObj.options.forEach((optionText, optionIdx) => {
        const label = document.createElement("label");
        label.className = "option-card";

        const radioInput = document.createElement("input");
        radioInput.type = "radio";
        radioInput.name = "trivia-option";
        radioInput.value = optionText;
        radioInput.id = `option-${optionIdx}`;

        const spanText = document.createElement("span");
        spanText.textContent = optionText;

        label.appendChild(radioInput);
        label.appendChild(spanText);
        optionsContainer.appendChild(label);
    });
}



function initGame() {
    const allQuestions = loadQuestions();
    activeQuestions = shuffleArray(allQuestions).slice(0, QUESTIONS_PER_ROUND);
    currentQuestionIndex = 0;
    score = 0;

    renderQuestion(
        activeQuestions[currentQuestionIndex],
        currentQuestionIndex,
        QUESTIONS_PER_ROUND
    );
}

document.addEventListener("DOMContentLoaded", initGame);