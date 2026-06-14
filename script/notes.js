const queenGame = document.getElementById("queen").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/4 ) {
        computerMove="queen";
        result ="Win";
        alert(`You picked queen, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/4 && randomNumber<2/4 ) {
        computerMove="king";
        result ="Lose";
        alert(`You picked queen, computer picked ${computerMove}.You ${result}`)
    } else if (randomNumber>=2/4 && randomNumber<3/4 ) {
        computerMove="ace";
        result ="Lose";
        alert(`You picked queen, computer picked ${computerMove}.You ${result}`)
    }else {
         computerMove = "joker";
        result = "Lose ";
        alert(`You picked queen, computer picked ${computerMove}.You ${result}`)
    }
    })
    
const kingGame = document.getElementById("king").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/4 ) {
        computerMove="queen";
        result ="Lose";
        alert(`You picked king, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/4 && randomNumber<2/4 ) {
        computerMove="king";
        result ="Win";
        alert(`You picked king, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=2/4 && randomNumber<3/4 ) {
        computerMove="ace";
        result ="Lose";
        alert(`You picked king, computer picked ${computerMove}.You ${result}`)
    }else { 
        computerMove = "joker";
        result = "Lose ";
        alert(`You picked king, computer picked ${computerMove}.You ${result}`)
    }
    })
const aceGame = document.getElementById("ace").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/4 ) {
        computerMove="queen";
        result ="Lose";
        alert(`You picked ace, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/4 && randomNumber<2/4 ) {
        computerMove="king";
        result ="Lose";
        alert(`You picked ace, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=2/4 && randomNumber<3/4 ) {
        computerMove="ace";
        result ="Win";
        alert(`You picked ace, computer picked ${computerMove}.You ${result}`)
    }else {
         computerMove = "joker";
        result = "Lose ";
        alert(`You picked ace, computer picked ${computerMove}.You ${result}`)
    }
    })
    const jokerGame = document.getElementById("joker").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/4 ) {
        computerMove="queen";
        result ="Lose";
        alert(`You picked joker, computer picked ${computerMove}.The joker slipped on a banana peel  at the finish line. You ${result}`)
    }else if (randomNumber>=1/4 && randomNumber<2/4 ) {
        computerMove="king";
        result ="Lose";
        alert(`You picked joker, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=2/4 && randomNumber<3/4 ) {
        computerMove="ace";
        result ="Lose";
        alert(`You picked joker, computer picked ${computerMove}.You ${result}`)
    
    }else {
         computerMove = "joker";
        result = "Win ";
        alert(`You picked joker, computer picked ${computerMove}.The joker turned the deck upside down and walked away with the victory. You ${result}`)
    }
    })

    function playQueen (){
        queenGame

    }
    function playKing (){
        kingGame
    }
    function playAce (){
        aceGame
    }
    function playJoker (){
        aceGame
    }