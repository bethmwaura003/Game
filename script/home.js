let randomNumber = Math.random()*1000;
console.log(randomNumber);
const rockGame = document.getElementById("rock").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/3 ) {
        computerMove="Rock";
        result ="Win";
        alert(`You picked Rock, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/3 && randomNumber<2/3 ) {
        computerMove="Paper";
        result ="Lose";
        alert(`You picked Rock, computer picked ${computerMove}.You ${result}`)
    }else {
         computerMove = "scissor";
        result = "Lose ";
        alert(`You picked Rock, computer picked ${computerMove}.You ${result}`)
    }
    })
    
const PaperGame = document.getElementById("paper").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/3 ) {
        computerMove="Rock";
        result ="Lose";
        alert(`You picked Paper, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/3 && randomNumber<2/3 ) {
        computerMove="Paper";
        result ="Win";
        alert(`You picked Paper, computer picked ${computerMove}.You ${result}`)
    }else { 
        computerMove = "scissor";
        result = "Lose ";
        alert(`You picked Paper, computer picked ${computerMove}.You ${result}`)
    }
    })
const ScissorGame = document.getElementById("scissors").addEventListener("click",() =>{
    let randomNumber=Math.random();
    let computerMove = "";
    let result= "";
    if(randomNumber>=0 && randomNumber<1/3 ) {
        computerMove="Rock";
        result ="Lose";
        alert(`You picked Scisssor, computer picked ${computerMove}.You ${result}`)
    }else if (randomNumber>=1/3 && randomNumber<2/3 ) {
        computerMove="Paper";
        result ="Lose";
        alert(`You picked Scissor, computer picked ${computerMove}.You ${result}`)
    }else {
         computerMove = "scissor";
        result = "Win ";
        alert(`You picked Scisssor, computer picked ${computerMove}.You ${result}`)
    }
    })
    function playRock (){
        rockGame

    }
    function playPaper (){
        PaperGame
    }
    function playScissor (){
        ScissorGame
    }
    