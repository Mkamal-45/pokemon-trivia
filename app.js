"use strict";
const getElement = selector => document.querySelector(selector);
const QUESTIONS_PER_ROUND= 10;
const STORAGE_KEY= 'pkmn trivia custom questions'
const DEFAULT_QUESTION_IMAGE ="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png";
let customQuestions = [];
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
const addQuestionForm = getElement("#add-question-form");
const newQuestionText = getElement("#new-question-text");
const optionInput1 = getElement("#option-input-1");
const optionInput2 = getElement("#option-input-2");
const optionInput3 = getElement("#option-input-3");
const optionInput4 = getElement("#option-input-4");
const correctAnswerSelect = getElement("#correct-answer-select");
const newImageUrl= getElement("#new-image-url");
const formValidationMessage= getElement("#form-validation-message");
const defaultImgPreview = getElement("#default-img-preview");
if (defaultImgPreview) {
    defaultImgPreview.src = DEFAULT_QUESTION_IMAGE;
}

function getStoredQuestions() {
    try {
        const rawData =localStorage.getItem(STORAGE_KEY);
        if (!rawData) {
        return [];
        }
        const parsedData = JSON.parse(rawData);
        return Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
        console.error("Failed to read custom questions from localStorage:", error);
        return [];
    }

};

function saveQuestionToStorage(newQuestionObj) {
    const existingStored = getStoredQuestions();
    existingStored.push(newQuestionObj);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existingStored));
};

function loadQuestions() {
    const storedQuestions= getStoredQuestions();
    return [...TRIVIA_QUESTIONS, ...storedQuestions];
};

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

    questionImage.onerror=()=>{
        questionImage.src= DEFAULT_QUESTION_IMAGE;
    };

    questionImage.src = questionObj.imageUrl || DEFAULT_QUESTION_IMAGE;
    questionImage.alt = questionObj.imageAlt || "PKMN trivia illustration";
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

};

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

function validateQuestionForm(questionText, options, correctIndex, imageUrl) {
    if (!questionText) {
        return {isValid: false, errorMessage: "Please enter the trivia question text."};
    }

    const hasEmptyOption = options.some((opt) => opt.length === 0);
    if (hasEmptyOption) {
        return {isValid: false, errorMessage: "All 4 answer options must be filled out."};
    }

    const uniqueOptions = new Set(options.map((opt) => opt.toLowerCase()));
    if (uniqueOptions.size < options.length) {
        return {isValid: false, errorMessage: "All 4 answer options must be unique."};
    }

    if (correctIndex === "") {
        return {isValid: false,errorMessage: "Please select which option is the correct answer."};
    }

    if (imageUrl && !/^https?:\/\/.+/i.test(imageUrl)) {
        return {isValid: false,errorMessage: "Image URL must start with http:// or https:// (or leave it blank)."};
    }

    return {isValid: true, errorMessage: "" };


};

function handleAddQuestionSubmit(event) {
    event.preventDefault();

    const questionText = newQuestionText.value.trim();
    const options = [
        optionInput1.value.trim(),
        optionInput2.value.trim(),
        optionInput3.value.trim(),
        optionInput4.value.trim()
    ];
    const correctIndex = correctAnswerSelect.value;
    const rawImageUrl = newImageUrl.value.trim();

    const validation = validateQuestionForm(
        questionText,
        options,
        correctIndex,
        rawImageUrl
    );

    if (!validation.isValid) {
        formValidationMessage.textContent = validation.errorMessage;
        formValidationMessage.className = "feedback incorrect";
        return;
    }

    const newQuestionObj = {
        id: Date.now(),
        question: questionText,
        options: options,
        correctAnswer: options[Number(correctIndex)],
        imageUrl: rawImageUrl || DEFAULT_QUESTION_IMAGE,
        imageAlt: `Custom Pokémon trivia artwork for: ${questionText}`
    };

    //customQuestions.push(newQuestionObj);
    saveQuestionToStorage(newQuestionObj);
    addQuestionForm.reset();

    const updatedPoolSize= loadQuestions().length;
    formValidationMessage.textContent =`Question saved to localStorage! Total pool is now ${updatedPoolSize} questions.`;
    formValidationMessage.className ="feedback correct";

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
addQuestionForm.addEventListener("submit", handleAddQuestionSubmit);
document.addEventListener("DOMContentLoaded", initGame);