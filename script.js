const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;
let currentQuestion = 0;
let answerLocked = false;

// QUIZ QUESTIONS
const questions = [
    {
        question: "When did we meet for the first time?",
        emoji: "🌧️❤️",
        options: ["15 May", "26 August", "3 July", "1 January"],
        answer: 1,
        message: "Yes! 26 August, our beautiful Sawan memory. ❤️"
    },
    {
        question: "What did Akash give you when you first met?",
        emoji: "🌹",
        options: ["Dress", "Teddy Bear", "A Ring", "A neckless"],
        answer: 2,
        message: "A ring for my favourite girl! 💍"
    },
    {
        question: "When is your birthday, MiniMoon?",
        emoji: "🎂",
        options: ["3 July", "15 May", "26 August", "1 January"],
        answer: 1,
        message: "Of course! The birthday of my favourite person. 🎂❤️"
    },
    {
        question: "When is Akash's birthday?",
        emoji: "🎁",
        options: ["25 May", "26 August", "3 July", "15 May"],
        answer: 2,
        message: "You remembered my birthday! That's so sweet. 🥰"
    },
    {
        question: "Which subject are you preparing for?",
        emoji: "🩺",
        options: ["JEE", "NEET", "UPSC", "GATE"],
        answer: 1,
        message: "Future doctor! I believe in you, Priya. 🩺"
    },
    {
        question: "Which one is your favourite?",
        emoji: "🍜",
        options: ["Pizza", "Burger", "Maggi", "Pasta"],
        answer: 2,
        message: "My Maggi Queen! 🍜 You deserve all the happiness."
    }
];

const punishments = [
    "Oops! One flying kiss for Akash first. 😘 Try again!",
    "Wrong answer! Send Akash your cutest smile. 😁 Try again!",
    "Oh no! You owe Akash one virtual hug. 🤗 Try again!",
    "MiniMoon, think again! Your surprise is waiting. 💗"
];


// OPEN WEBSITE AFTER NEW YEAR INTRO
function openWebsite() {
    document.getElementById("introScreen").classList.add("hide");

    // Show only quiz section
    document.getElementById("quiz").classList.add("unlocked");

    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });

    music.play().then(() => {
        musicPlaying = true;
        musicBtn.innerHTML = "🎵 Music Playing ❤️";
    }).catch(() => {
        musicBtn.innerHTML = "🎵 Play Our Music";
    });

    megaFireworks();
}


// MUSIC CONTROL
function toggleMusic() {
    if (!musicPlaying) {
        music.play().then(() => {
            musicPlaying = true;
            musicBtn.innerHTML = "🎵 Music Playing ❤️";
        }).catch(() => {
            musicBtn.innerHTML = "🎵 Tap To Play";
        });
    } else {
        music.pause();
        musicPlaying = false;
        musicBtn.innerHTML = "🎵 Play Our Music";
    }
}


// START SURPRISE AND OPEN QUIZ
function startSurprise() {
    megaFireworks();

    for (let i = 0; i < 30; i++) {
        setTimeout(createPetal, i * 100);
    }

    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });

    loadQuestion();
}


// LOAD QUESTION
function loadQuestion() {
    answerLocked = false;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerText =
        'QUESTION ${currentQuestion + 1} / ${questions.length}';

    document.getElementById("questionEmoji").innerText = q.emoji;
    document.getElementById("questionText").innerText = q.question;
    document.getElementById("quizFeedback").innerText = "";

    const progress =
        (currentQuestion / questions.length) * 100;

    document.getElementById("quizProgress").style.width =
        progress + "%";

    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.innerText = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsBox.appendChild(button);
    });
}


// CHECK ANSWER
function checkAnswer(selectedIndex) {
    if (answerLocked) return;

    const q = questions[currentQuestion];

    if (selectedIndex === q.answer) {
        answerLocked = true;

        document.getElementById("quizFeedback").innerText =
            "Correct answer! ❤️";

        document.getElementById("popupEmoji").innerText = "💖";
        document.getElementById("popupTitle").innerText =
            "Yay! Correct Answer!";

        document.getElementById("popupMessage").innerText =
            q.message;

        const nextButton = document.getElementById("quizNextBtn");

        if (currentQuestion === questions.length - 1) {
            nextButton.innerText = "Explore Our Memories 🌸";
        } else {
            nextButton.innerText = "Next Question ❤️";
        }

        document.getElementById("quizPopup").classList.add("show");

        megaFireworks();

    } else {
        const randomPunishment =
            punishments[Math.floor(Math.random() * punishments.length)];

        document.getElementById("wrongMessage").innerText =
            randomPunishment;

        document.getElementById("wrongPopup").classList.add("show");
    }
}


// CLOSE WRONG ANSWER POPUP
function closeWrongPopup() {
    document.getElementById("wrongPopup").classList.remove("show");
}


// NEXT QUESTION OR CONTINUE TO STORY
function continueQuiz() {
    document.getElementById("quizPopup").classList.remove("show");

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();

        document.getElementById("quiz").scrollIntoView({
            behavior: "smooth"
        });

    } else {

        // All questions completed!
        document.getElementById("quizProgress").style.width = "100%";

        const sections = [
            "home",
            "story",
            "universe",
            "blessings",
            "memories",
            "letter",
            "final"
        ];

        sections.forEach(id => {
            document.getElementById(id).classList.add("unlocked");
        });

        for (let i = 0; i < 50; i++) {
            setTimeout(createPetal, i * 100);
        }

        megaFireworks();

        document.getElementById("home").scrollIntoView({
            behavior: "smooth"
        });
    }
}

// FLOWER ANIMATION
function createPetal() {
    const petal = document.createElement("div");

    const flowers = [
        "🌸", "🌺", "🌷", "💗", "🌼",
        "❤️", "💖", "🌹", "💕", "💞"
    ];

    petal.className = "petal";

    petal.innerHTML =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    petal.style.fontSize =
        (25 + Math.random() * 22) + "px";

    document.getElementById("petals").appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 11000);
}


// AUTOMATIC FLOWERS
setInterval(createPetal, 750);


// FIREWORKS EFFECT
function megaFireworks() {
    const container = document.getElementById("fireworks");

    const emojis = [
        "🎆", "💖", "✨", "💥",
        "🌸", "❤️", "🌹", "💕"
    ];

    for (let i = 0; i < 65; i++) {
        const spark = document.createElement("div");

        spark.className = "spark";

        spark.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        spark.style.left = Math.random() * 100 + "vw";
        spark.style.top = Math.random() * 100 + "vh";

        spark.style.setProperty(
            "--x",
            (Math.random() - 0.5) * 450 + "px"
        );

        spark.style.setProperty(
            "--y",
            (Math.random() - 0.5) * 450 + "px"
        );

        container.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 1900);
    }
}


// FINAL SURPRISE
function finalSurprise() {
    megaFireworks();

    setTimeout(megaFireworks, 500);
    setTimeout(megaFireworks, 1200);
    setTimeout(megaFireworks, 2000);

    for (let i = 0; i < 100; i++) {
        setTimeout(createPetal, i * 45);
    }

    document.getElementById("finalMessage").innerHTML =
        "I Love You, My MiniMoon! 🌙❤️";

    document.getElementById("finalMessage").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// LOAD FIRST QUESTION
loadQuestion();
