
 const winSound = new Audio("sounds/win.mp3");
 const loseSound = new Audio("sounds/lose.mp3");

    const colors = ["Red", "Bleu", "Green", "Jaune", "Orange", "Purple"];
    let targetColor = "";

    const instruction = document.getElementById("instruction");
    const resultDiv = document.getElementById("result");
    const squares = document.querySelectorAll(".square");
    const resetButton = document.getElementById("reset");

    function startGame() {
      targetColor = colors[Math.floor(Math.random() * colors.length)];
      instruction.textContent = `Where Is The Right Color: ${targetColor}`;  
      
      resultDiv.textContent = "";

      squares.forEach(square => {
        square.querySelector("img").style.display = "none";
        square.style.pointerEvents = "auto";
      });
    }

    squares.forEach(square => {
      square.addEventListener("click", () => {
        const clickedColor = square.getAttribute("data-color");

        if (clickedColor === targetColor) {
          square.querySelector("img").style.display = "block";
          resultDiv.textContent = " Good";
          squares.forEach(sq => sq.style.pointerEvents = "none");
          document.getElementById("winSound").play();
        } else {
          resultDiv.textContent = "Repeat Again";
          document.getElementById("loseSound").play(); 
        }
      });
    });
    resetButton.addEventListener("click", startGame);

    startGame(); 
    function goHome() {
    window.location.href = "index.html";
}
