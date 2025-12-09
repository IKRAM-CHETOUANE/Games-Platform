
function goToGame(gameName) { 
            if (!gameName.endsWith(".html")) {
                gameName += ".html";
            }
            window.location.href = gameName; 
        } 
        