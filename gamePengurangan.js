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
            questionImage: "imgSoal/1.png",
            options: [
                { image: "imgPengurangan/Apengurangan1.png", correct: true },
                { image: "imgPengurangan/Bpengurangan1.png", correct: false },
                { image: "imgPengurangan/Cpengurangan1.png", correct: false },
                { image: "imgPengurangan/Dpengurangan1.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/2.png",
            options: [
                { image: "imgPengurangan/Apengurangan2.png", correct: false },
                { image: "imgPengurangan/Bpengurangan2.png", correct: false },
                { image: "imgPengurangan/Cpengurangan2.png", correct: false },
                { image: "imgPengurangan/Dpengurangan2.png", correct: true },
            ],
        },
        {
            questionImage: "imgSoal/3.png",
            options: [
                { image: "imgPengurangan/Apengurangan3.png", correct: false },
                { image: "imgPengurangan/Bpengurangan3.png", correct: true },
                { image: "imgPengurangan/Cpengurangan3.png", correct: false },
                { image: "imgPengurangan/Dpengurangan3.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/4.png",
            options: [
                { image: "imgPengurangan/Apengurangan4.png", correct: false },
                { image: "imgPengurangan/Bpengurangan4.png", correct: false },
                { image: "imgPengurangan/Cpengurangan4.png", correct: true },
                { image: "imgPengurangan/Dpengurangan4.png", correct: false },
            ],
        },
        {
            questionImage: "imgSoal/5.png",
            options: [
                { image: "imgPengurangan/Apengurangan5.png", correct: true },
                { image: "imgPengurangan/Bpengurangan5.png", correct: false },
                { image: "imgPengurangan/Cpengurangan5.png", correct: false },
                { image: "imgPengurangan/Dpengurangan5.png", correct: false },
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
            window.location.href = "pengurangan.html";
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
