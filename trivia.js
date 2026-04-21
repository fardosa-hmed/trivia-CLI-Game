const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const questions = [
    { question: "What does CPU stand for?", answer: "Central Processing Unit" },
    { question: "Which language is used for web styling?", answer: "CSS" },
    { question: "Is JavaScript single-threaded?", answer: "Yes" },
    { question: "What's my name hehe", answer: "Fardosa" }
];
let score = 0;
let currentQuestionIndex = 0;
let timeLeft = 40; 

function startTimer() {
    const timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(timer);
            console.log("\n--- TIME IS UP! ---");
            endGame();
        }
    }, 1000);
    return timer;
}

function askQuestion() {
    if (currentQuestionIndex < questions.length && timeLeft > 0) {
        const current = questions[currentQuestionIndex];
        console.log(`\nTime Remaining: ${timeLeft}s`);
        
        rl.question(`Question ${currentQuestionIndex + 1}: ${current.question}\nYour Answer: `, (userInput) => {
            if (userInput.toLowerCase() === current.answer.toLowerCase()) {
                console.log("✅ Correct!");
                score++;
            } else {
                console.log(`❌ Incorrect! The right answer was: ${current.answer}`);
            }
            currentQuestionIndex++;
            askQuestion(); 
        });
    } else {
        endGame();
    }
}

function endGame() {
    rl.close();
    console.log("\n============================");
    console.log("        GAME OVER");
    console.log(`Final Score: ${score}/${questions.length}`);

    const scoreMessage = questions.reduce((acc, _, index) => {
        const percentage = (score / questions.length) * 100;
        return percentage >= 50 ? "Great job! You passed." : "Keep practicing!";
    }, "");

    console.log(scoreMessage);
    console.log("============================\n");
    process.exit(); 
}

console.log("Welcome to the Tech Trivia CLI!");
console.log("You have 30 seconds to answer all questions. Go!");
const gameTimer = startTimer();
askQuestion();