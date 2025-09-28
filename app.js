let questions = [

    {
        question: "Which company developed JavaScript?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Netscape", correct: true },
            { text: "Google", correct: false },
            { text: "Oracle", correct: false },
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
        { text: "//", correct: true },
        { text: "/* */", correct: false },
        { text: "#", correct: false },
        { text: "<!-- -->", correct: false },
        ]
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        answers: [
        { text: "String", correct: false },
        { text: "Number", correct: false },
        { text: "Boolean", correct: false },
        { text: "Character", correct: true },
        ]
    }
    
];

// Elements
let question = document.getElementById("question")
let answerBtns = document.getElementById("answerBtns")
let nxtBtn = document.getElementById("nxtBtn")

let totalTime = 10;
let quizTimer;
let timerDispl = document.getElementById("timerDispl")

// Global Varaiables
let currQuesIndx = 0
let score = 0

function startQuiz() {
    currQuesIndx = 0
    score = 0

    // Questions shuffle then show
    questions = shuffleArray(questions)

    nxtBtn.textContent = "Next"
    startQuizTimer()
    showQues()
}

function showQues() {
    resetState()

    let currQues = questions[currQuesIndx]
    let quesNo = currQuesIndx + 1
    question.innerText = `${quesNo}. ${currQues.question}`

    // Answers shuffle then show
    let shuffledAnswers = shuffleArray([...currQues.answers]);

    shuffledAnswers.forEach(ans => {

        let button = document.createElement("button")
        button.innerText = ans.text
        button.className = "text-[#222] font-semibold w-full border border-blue-900 p-2.5 my-2 text-left rounded-md cursor-pointer duration-200 enabled:hover:bg-blue-950 enabled:hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
        answerBtns.appendChild(button)
        if (ans.correct) {
            button.dataset.correct = ans.correct
        }
        button.addEventListener("click" , selectdAns)

    });

}

function resetState() {

    nxtBtn.classList.add("hidden")
    let totalChild = answerBtns.children.length

    for (let i = totalChild - 1; i >= 0; i--) {
        answerBtns.removeChild(answerBtns.children[i])
    }

}

function selectdAns(e) {
    const selectdBtn = e.target
    const isCorect = selectdBtn.dataset.correct === "true"

    if (isCorect) {
        selectdBtn.classList.add("correct")
        score++
        console.log(score);
    }
    else{
        selectdBtn.classList.add("incorrect")
    }

    Array.from(answerBtns.children).forEach(btn => {
        console.log(btn);

        if (btn.dataset.correct === "true") {
            btn.classList.add("correct")
        }
        btn.disabled = true

    });

    nxtBtn.classList.remove("hidden")
}

function showScore() {
    resetState()

    // Quiz Completed Timer Stop
    clearInterval(quizTimer);

    question.innerText = `Your Score ${score} out of ${questions.length}!`
    nxtBtn.innerText = "Try Again"
    nxtBtn.classList.remove("hidden")

    // Restart quiz
    nextButton.onclick = () => {
        startQuiz();
    };
}

function handleNxtBtn() {
    currQuesIndx++

    if (currQuesIndx < questions.length) {
        startQuiz()
        showQues()
    }
    else {
        showScore()
    }
}

nxtBtn.addEventListener("click" , () => {

    if (currQuesIndx < questions.length) {
        handleNxtBtn()
    }
    else {
        startQuiz()
    }

})

function startQuizTimer() {
    
    totalTime = 10;
    timerDispl.innerText = `${totalTime}s`

    clearInterval(quizTimer);

    quizTimer = setInterval(() => {
        
        totalTime--
        timerDispl.innerText = `${totalTime}s`

        if (totalTime <= 0) {
            clearInterval(quizTimer);
            showScore();
        }

    }, 1000);

}

function shuffleArray(array) {

    let questionsArray = array
    let randomNum = Math.random() - 0.3

    let sort = questionsArray.sort(() => randomNum)
    return sort
    
}

startQuiz()
showQues()