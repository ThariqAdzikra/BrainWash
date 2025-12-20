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
            questionImage: "imgSoal/1Per.png",
            options: [
                { image: "imgPerkalian/Aperkalian1.png", correct: false },
                { image: "imgPerkalian/Bperkalian1.png", correct: true },
                { image: "imgPerkalian/Cperkalian1.png", correct: false },
                { image: "imgPerkalian/Dperkalian1.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/2Per.png",
            options: [
                { image: "imgPerkalian/Aperkalian2.png", correct: true },
                { image: "imgPerkalian/Bperkalian2.png", correct: false },
                { image: "imgPerkalian/Cperkalian2.png", correct: false },
                { image: "imgPerkalian/Dperkalian2.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/3Per.png",
            options: [
                { image: "imgPerkalian/Aperkalian3.png", correct: false },
                { image: "imgPerkalian/Bperkalian3.png", correct: false },
                { image: "imgPerkalian/Cperkalian3.jpeg", correct: true },
                { image: "imgPerkalian/Dperkalian3.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/4Per.png",
            options: [
                { image: "imgPerkalian/Aperkalian4.png", correct: true },
                { image: "imgPerkalian/Bperkalian4.png", correct: false },
                { image: "imgPerkalian/Cperkalia4n.png", correct: false },
                { image: "imgPerkalian/Dperkalian4.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/5Per.png",
            options: [
                { image: "imgPerkalian/Aperkalian5.png", correct: false },
                { image: "imgPerkalian/Bperkalian5.png", correct: false },
                { image: "imgPerkalian/Cperkalian5.png", correct: true },
                { image: "imgPerkalian/Dperkalian5.png", correct: false },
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
        }, 2000);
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
            window.location.href = "perkalian.html";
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
