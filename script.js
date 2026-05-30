let userScore = 0;
let compScore = 0;

function play(user) {

    const choices = ["S", "W", "G"];
    const comp = choices[Math.floor(Math.random() * 3)];

    // Show choices
    document.getElementById("user").innerText = "You: " + fullName(user);
    document.getElementById("computer").innerText = "Computer: " + fullName(comp);

    let resultText = "";

    if (user === comp) {
        resultText = "🤝 Draw!";
    }
    else if (
        (user === "S" && comp === "W") ||
        (user === "W" && comp === "G") ||
        (user === "G" && comp === "S")
    ) {
        resultText = "🎉 You Win!";
        userScore++;
    }
    else {
        resultText = "💻 Computer Wins!";
        compScore++;
    }

    document.getElementById("result").innerText = resultText;

    // Update score
    document.getElementById("userScore").innerText = userScore;
    document.getElementById("compScore").innerText = compScore;
}

// Convert short form to full name
function fullName(letter) {
    if (letter === "S") return "Snake 🐍";
    if (letter === "W") return "Water 💧";
    if (letter === "G") return "Gun 🔫";
}