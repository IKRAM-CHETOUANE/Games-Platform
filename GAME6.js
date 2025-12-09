const images = [ 
    // { src: "carote.jpg", word: "carote" },
    { src: "chat.jpg", word: "chat" },
    { src: "camera.jpg", word: "camera" },
    { src: "Orange2.jpg", word: "orange" },
    { src: "telephone.jpg", word: "telephone" },
    // { src: "bureau.jpg", word: "bureau" },
    { src: "ananas.jpg", word: "ananas" },
    { src: "cheval.jpg", word: "cheval" },
    { src: "chaise.jpg", word: "chaise" },
    { src: "pomme.jpg", word: "pomme" },
    { src: "lampe.jpg", word: "lampe" },
    { src: "poisson.jpg", word: "poisson" },
    { src: "ordinateur.jpg", word: "ordinateur" },
    { src: "sac.jpg", word: "sac" },
    { src: "poivron.jpg", word: "poivron" }
  ];
  let currentIndex = 0;
  let currentWord = "";
  let timer = 20;
  let interval;
  function newGame() {
    currentWord = "";
    document.getElementById("currentWord").textContent = "";
    document.getElementById("result").textContent = "";
    const image = images[currentIndex];
    document.getElementById("image").src = image.src;
    const letters = shuffleLetters(image.word);
    const lettersDiv = document.getElementById("letters");
    lettersDiv.innerHTML = "";
    letters.forEach(letter => {
      const btn = document.createElement("button");
      btn.textContent = letter;
      btn.className = "btn btn-outline-primary letter-btn";
      btn.onclick = () => {
        currentWord += letter;
        document.getElementById("currentWord").textContent = currentWord;
        btn.disabled = true;
        if (currentWord.length === image.word.length) checkWord();
      };
      lettersDiv.appendChild(btn);
    });
    resetTimer();
    currentIndex = (currentIndex + 1) % images.length;
  }
  function shuffleLetters(word) {
    const extra = ['x', 'z', 'm', 'n', 'e']; 
    const array = word.split("").concat(extra);
    return array.sort(() => 0.5 - Math.random());
  }
  function checkWord() {
    clearInterval(interval);
    const correct = images[(currentIndex - 1 + images.length) % images.length].word;
    if (currentWord.toLowerCase() === correct) {
      document.getElementById("result").textContent = "Good🎉";
      document.getElementById("result").style.color = "green";
      document.getElementById("winSound").play();
    } else {
      document.getElementById("result").textContent = "Repeat Again";
      document.getElementById("result").style.color = "red";
      document.getElementById("errorSound").play(); 
    }
    disableAllButtons();
    document.getElementById("nextBtn").disabled = false;
    setTimeout(() => {
      newGame(); 
      document.getElementById("nextBtn").disabled = true; 
    }, 3000);
  }
  function resetTimer() {
    clearInterval(interval);
    timer = 20;
    document.getElementById("timer").textContent = "Time: " + timer + "s";
    interval = setInterval(() => {
      timer--;
      document.getElementById("timer").textContent = "Time: " + timer + "s";
      if (timer <= 0) {
        clearInterval(interval);
        document.getElementById("result").textContent = "";
        document.getElementById("result").style.color = "orange";
        disableAllButtons();
        document.getElementById("nextBtn").disabled = false;
      }
    }, 1000);
  }
  function clearWord() {
    currentWord = "";
    document.getElementById("currentWord").textContent = "";
    document.getElementById("result").textContent = "";
    
    const buttons = document.querySelectorAll("#letters button");
    buttons.forEach(btn => btn.disabled = false);
  }
  
  function disableAllButtons() {
    const buttons = document.querySelectorAll("#letters button");
    buttons.forEach(btn => btn.disabled = true);
  }
  
  newGame();
  function goHome() {
    window.location.href = "index.html";
}
