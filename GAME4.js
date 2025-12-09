 const cards = document.querySelectorAll('.card');  
    let firstCard = null;
    let lockBoard = false;

    const shuffleCards = () => {
      const board = document.getElementById("game-board");
      const cardsArray = Array.from(cards);
      cardsArray.sort(() => 0.5 - Math.random());
      cardsArray.forEach(card => board.appendChild(card));
    };
    shuffleCards();

    cards.forEach(card => {
      card.addEventListener('click', () => {
        if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;

        card.classList.add('flipped');
     
        if (!firstCard) {
          firstCard = card;
        } else {
          if (card.dataset.image === firstCard.dataset.image) {
            card.classList.add("matched");
            firstCard.classList.add("matched");
            firstCard = null;

            if (document.querySelectorAll(".matched").length === cards.length) {
              setTimeout(() => alert(" Good Job ! You Are The Winner!"), 500);
              document.getElementById("victory-sound").play();
            }

          } else {
            lockBoard = true;
            setTimeout(() => {
              card.classList.remove("flipped");
              firstCard.classList.remove("flipped");
              firstCard = null;
              lockBoard = false;
            }, 1000);
          }
        }
      });
    });
    function goHome() {
    window.location.href = "index.html";
}
