const words = [
        "INTERNET",
        "CODE",
        "INFORMATION",
        "COMPUTER",
        "CLASS",
        "REQUEST",
        "COUNTRY",
        "SCHOOL",
        "PROJECT"
    ];

    let currentWord = "";
    let scrambled = "";

    function scramble(word) {
        return word.split("").sort(() => Math.random() - 0.5).join("");
    }

    function newWord() {
        document.getElementById("result").textContent = "";
        currentWord = words[Math.floor(Math.random() * words.length)];
        scrambled = scramble(currentWord);
        document.getElementById("scramble").textContent = scrambled;
        document.getElementById("answer").value = "";
    }

    function checkAnswer() {
        const user = document.getElementById("answer").value;

        if (user === currentWord) {
            document.getElementById("result").textContent = "Correct";
            document.getElementById("result").style.color = "green";
        } else {
            document.getElementById("result").textContent = "Wrong!Try Again";
            document.getElementById("result").style.color = "red";
        }
    }

    newWord();
    function goHome() {
    window.location.href = "index.html";
}
