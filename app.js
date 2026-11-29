"use strict";
const getElement = selector => document.querySelector(selector);
const QUESTIONS_PER_ROUND= 10;
let activeQuestions= [];
let currentQuestionIndex= 0;
let score = 0;
let isTransitioning= false;

const questionCounter = getElement("#question-counter");
const liveScore = getElement("#live-score");
const progressFill = getElement("#progress-fill");
const questionImage = getElement("#question-image");
const questionText = getElement("#question-text");
const optionsContainer = getElement("#options-container");
const feedbackMessage = getElement("#feedback-message");
const answerForm = getElement('#answer-form');
const submitAnsBtn= getElement('#submit-answer-btn');
const quizSection =getElement("#quiz-section");
const resultsSection = getElement("#results-section");
const finalScoreText = getElement("#final-score-text");
const finalRankText= getElement("#final-rank-text");
const playAgainBtn =getElement("#play-again-btn");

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
    isTransitioning = false;
    submitAnsBtn.disabled= false;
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

function handleAnswerSubmit(event) {
    event.preventDefault();
    if (isTransitioning) {
        return;
    }
    const selectedRadio = document.querySelector('input[name="trivia-option"]:checked');

    if (!selectedRadio) {
        feedbackMessage.textContent = "Please select an answer before submitting.";
        feedbackMessage.className = "feedback warning";
        return;
    }

    isTransitioning = true;
    submitAnsBtn.disabled = true;

    const currentQuestion = activeQuestions[currentQuestionIndex];
    const userAnswer = selectedRadio.value;

    if (userAnswer === currentQuestion.correctAnswer) {
        score += 1;
        liveScore.textContent = `Score: ${score}`;
        feedbackMessage.textContent = "Correct! Well done, Trainer.";
        feedbackMessage.className = "feedback correct";
    } else {
        feedbackMessage.textContent = `Incorrect! The correct answer was: ${currentQuestion.correctAnswer}`;
        feedbackMessage.className = "feedback incorrect";
    }

    setTimeout(advanceToNextQuestion, 1200); //move to the new question after feedback!!!

};

function advanceToNextQuestion() {
    currentQuestionIndex+= 1;

    if (currentQuestionIndex < activeQuestions.length) {
        renderQuestion(activeQuestions[currentQuestionIndex],
        currentQuestionIndex,QUESTIONS_PER_ROUND);
    } else {
        //feedbackMessage.textContent = `Round finished! Final Score: ${score} / ${QUESTIONS_PER_ROUND}`;
        //feedbackMessage.className = "feedback correct";
        showResults();
    }

};

function getTrainerRank(finalScore) {
    if (finalScore === QUESTIONS_PER_ROUND) {
        return "Pokémon Master";
    }
    if (finalScore >= 8) {
        return "Battle Tycoon";
    }
    if (finalScore >= 5) {
        return "Ace Trainer";
    }
    return "Youngster";

};

function showResults() {
    quizSection.classList.add("hidden");
    resultsSection.classList.remove("hidden");

    finalScoreText.textContent = `You scored ${score} out of ${QUESTIONS_PER_ROUND}!`;
    finalRankText.textContent = `Trainer Rank: ${getTrainerRank(score)}`;
}

function resetGame() {
    resultsSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    initGame();

};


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


answerForm.addEventListener("submit", handleAnswerSubmit);
playAgainBtn.addEventListener("click", resetGame);
document.addEventListener("DOMContentLoaded", initGame);