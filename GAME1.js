let soundClick = document.getElementById("sound-click")
                let soundWin = document.getElementById("sound-win")
                let soundDraw = document.getElementById("sound-draw")

                let button = document.getElementById("button"); 
                let cells = document.querySelectorAll(".cell"); 
                let board = Array(9).fill(null); let cont = 1; 
                function verifier() { 
                    const winCombos = [ 
                        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
                        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
                        [0, 4, 8], [2, 4, 6] 
                    ]
                    for (let combo of winCombos) { 
                        const [a, b, c] = combo
                        if (board[a] && board[a] === board[b] && board[a] === board[c]) { 
                            return board[a] 
                        } 
                        } 
                        return null
                } 
                function  terminerJeu(gagnant) {
                    setTimeout(() => { 
                        alert("Player " + gagnant + " has won!"); 
                    }, 100) 
                } 
                cells.forEach(cell => { 
                    cell.addEventListener("click", () => { 
                    const index = Number(cell.getAttribute("data-index"))
                    if (cell.innerHTML === "" && !board[index]) { 
                        soundClick.play() 
                        if (cont % 2 === 0) { 
                            cell.innerHTML = "X"; board[index] = "X"
                        } 
                        else{ 
                            cell.innerHTML = "O"; board[index] = "O"
                        } 
                        cont++; 
                        const gagnant = verifier(); 
                            if (gagnant) {
                                if ((gagnant === "X" && cont % 2 === 1) || (gagnant === "O" && cont % 2 === 0)) {
                                    soundWin.play(); 
                                }
                                terminerJeu(gagnant)
                            } 
                            else if (cont > 9) { 
                                setTimeout(() => { 
                                    soundDraw.play()
                                        alert("Match nul !") 
                                }, 100) 
                            } 
                            } 
                        }) 
                    })
                    button.addEventListener("click", () => { 
                        cells.forEach(cell => { 
                            cell.innerHTML = "" 
                        })
                        cont = 1; board = Array(9).fill(null);
                    })
                    function goHome() {
    window.location.href = "index.html";
}
