"use strict";
(function () {
    const timerElement = document.getElementById("timer");
    const scoreElement = document.getElementById("score");
    const questionImage = document.querySelector(".soal img");
    const optionElements = document.querySelectorAll(".jawaban img");
    const popupElement = document.getElementById("popup");
    const popupScoreText = document.getElementById("popupScoreText");
    const popupStars = document.getElementById("popupStars");
    const popupMessage = document.getElementById("popupMessage");
    const backgroundMusic = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");
    const musicIcon = document.getElementById("musicIcon");
    const closeButton = document.getElementById("closeButton");

    const endGameSound = new Audio("sound/endSound.mp3");
    endGameSound.preload = "auto";

    let score = 0;
    let currentQuestionIndex = 0;
    const maxQuestions = 5;
    let timerDuration = 30;
    let timerInterval;

    const questions = [
        {
            questionImage: "imgSoal/soalPenjumlahan1.png",
            options: [
                { image: "imgPenjumlahan/APenjumlahan1.png", correct: true },
                { image: "imgPenjumlahan/BPenjumlahan1.png", correct: false },
                { image: "imgPenjumlahan/CPenjumlahan1.png", correct: false },
                { image: "imgPenjumlahan/Dpenjumlahan1.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/soalPenjumlahan2.png",
            options: [
                { image: "imgPenjumlahan/APenjumlahan2.png", correct: false },
                { image: "imgPenjumlahan/BPenjumlahan2.png", correct: true },
                { image: "imgPenjumlahan/CPenjumlahan2.png", correct: false },
                { image: "imgPenjumlahan/Dpenjumlahan2.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/soalPenjumlahan3.png",
            options: [
                { image: "imgPenjumlahan/APenjumlahan3.png", correct: false },
                { image: "imgPenjumlahan/BPenjumlahan3.png", correct: true },
                { image: "imgPenjumlahan/CPenjumlahan3.png", correct: false },
                { image: "imgPenjumlahan/Dpenjumlahan3.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/soalPenjumlahan4.png",
            options: [
                { image: "imgPenjumlahan/APenjumlahan4.png", correct: false },
                { image: "imgPenjumlahan/BPenjumlahan4.png", correct: true },
                { image: "imgPenjumlahan/CPenjumlahan4.png", correct: false },
                { image: "imgPenjumlahan/Dpenjumlahan4.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/soalPenjumlahan5.png",
            options: [
                { image: "imgPenjumlahan/APenjumlahan5.png", correct: false },
                { image: "imgPenjumlahan/BPenjumlahan5.png", correct: false },
                { image: "imgPenjumlahan/CPenjumlahan5.png", correct: true },
                { image: "imgPenjumlahan/Dpenjumlahan5.png", correct: false },
            ],
        },
    ];

    function loadQuestion(index) {
        if (index >= questions.length) {
            endGame();
            return;
        }

        const question = questions[index];

        questionImage.src = question.questionImage;

        question.options.forEach((option, i) => {
            const optionElement = optionElements[i];
            optionElement.src = option.image;
            optionElement.dataset.correct = option.correct;
            optionElement.style.border = "none";
            optionElement.style.pointerEvents = "auto";
        });
    }

    function handleOptionClick(event) {
        const selectedOption = event.target;
        const isCorrect = selectedOption.dataset.correct === "true";

        optionElements.forEach((option) => {
            option.style.pointerEvents = "none";
        });

        if (isCorrect) {
            selectedOption.style.border = "5px solid green";
            score += 20;
        } else {
            selectedOption.style.border = "5px solid red";
        }

        scoreElement.textContent = `${score} Points`;

        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex >= maxQuestions) {
                clearInterval(timerInterval);
                endGame();
            } else {
                loadQuestion(currentQuestionIndex);
            }
        }, 1000);
    }

    function startTimer() {
        timerInterval = setInterval(() => {
            timerDuration--;
            const seconds = String(timerDuration).padStart(2, "0");
            timerElement.textContent = `00:${seconds}`;
    
            if (timerDuration <= 0) {
                clearInterval(timerInterval);
                endGame();
            }
        }, 1000);
    }

    function endGame() {
        clearInterval(timerInterval);
        backgroundMusic.pause();
        endGameSound.play();
        showPopup(score);
    }

    function showPopup(score) {
        popupScoreText.textContent = `Score: ${score} Point`;

        let stars = Math.floor(score / 20);
        popupStars.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const star = document.createElement('i');
            if (i < stars) {
                star.classList.add('bi', 'bi-star-fill');
            } else {
                star.classList.add('bi', 'bi-star');
            }
            popupStars.appendChild(star);
        }

        if (score >= 80) {
            popupMessage.textContent = 'Excellent!';
        } else if (score >= 40) {
            popupMessage.textContent = 'Good Job!';
        } else {
            popupMessage.textContent = 'Better luck next time!';
        }

        popupElement.classList.remove('d-none');
        popupElement.classList.add('d-flex');

        closeButton.addEventListener("click", closePopup);
    }

    function closePopup() {
        if (popupElement.classList.contains("d-flex")) {
            popupElement.classList.remove("d-flex");
            popupElement.classList.add("d-none");
            window.location.href = "penjumlahan.html";
        }
    }

    function toggleMusic() {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicIcon.classList.remove('bi-volume-off');
            musicIcon.classList.add('bi-volume-up');
        } else {
            backgroundMusic.pause();
            musicIcon.classList.remove('bi-volume-up');
            musicIcon.classList.add('bi-volume-off');
        }
    }

    optionElements.forEach((option) => {
        option.addEventListener("click", handleOptionClick);
    });

    musicToggle.addEventListener("click", toggleMusic);

    loadQuestion(currentQuestionIndex);
    startTimer();
    backgroundMusic.play();
})();
