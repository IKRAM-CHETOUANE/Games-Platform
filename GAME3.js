 const questions = [
        { image: "france.jpg", options: ["Italie", "France", "Espagne"], answer: "France" },
        { image: "italie.jpg", options: ["Belgique", "Italie", "Algérie"], answer: "Italie" },
        { image: "maroc.jpg", options: ["Espagne", "France", "Maroc"], answer: "Maroc" },
        { image: "turkie.jpg", options: ["Turquie", "Portugal", "Argentine"], answer: "Turquie" },
        { image: "suede.jpg", options: ["Colombie", "Mexique", "Suède"], answer: "Suède" },
        { image: "espagne.jpg", options: ["Iran", "Japon", "Espagne"], answer: "Espagne" },
        { image: "iran.jpg", options: ["Iran", "Malaisie", "Jordanie"], answer: "Iran" },
        { image: "chine.jpg", options: ["Japon", "Corée du Sud", "Chine"], answer: "Chine" },
        { image: "almange.jpg", options: ["États-Unis", "Allemagne", "Australie"], answer: "Allemagne" },
        { image: "mexique.jpg", options: ["Espagne", "Mexique", "Brésil"], answer: "Mexique" },
        { image: "russsie.jpg", options: ["Ukraine", "Russie", "Pologne"], answer: "Russie" },
      ];
      let remainingQuestions = [...questions];
      let score = 0;
      const img = document.getElementById("countryImage");
      const optionsDiv = document.getElementById("options");
      const result = document.getElementById("result");
      const correctSound = document.getElementById("correctSound");
      const wrongSound = document.getElementById("wrongSound");
      const scoreDisplay = document.getElementById("score");
      function loadQuestion() {
        result.textContent = "";
        if (remainingQuestions.length === 0) {
          result.textContent = "🎉 Congratulations" + score;
          optionsDiv.innerHTML = "";
          // img.src = "";
          return;
        }
   
        const index = Math.floor(Math.random() * remainingQuestions.length);
        const q = remainingQuestions.splice(index, 1)[0];
        img.src = q.image;
        img.alt = q.answer;
        optionsDiv.innerHTML = "";
        q.options.forEach((option) => {
          const btn = document.createElement("button");
          btn.className = "btn btn-outline-primary btn-option";
          btn.textContent = option;
          btn.onclick = () => checkAnswer(option, q.answer);
          optionsDiv.appendChild(btn);
        });
      }
      function checkAnswer(selected, correct) {
        if (selected === correct) {
          score++;
          result.textContent = "✅correct";
          result.style.color = "green";
          correctSound.play();
        } else {
          result.textContent = "❌wrong";
          result.style.color = "red";
          wrongSound.play();
        }
        scoreDisplay.textContent = "Score:" + score;
        setTimeout(() => {
          loadQuestion();
        }, 1500);
      }
      loadQuestion();
      function goHome() {
    window.location.href = "index.html";
}
