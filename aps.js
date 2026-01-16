let userScore = 0;
let computerScore = 0;
let userChoice;
let choices = ["rock","Paper","Scissors"];
let emojis = {"rock":"👊","Paper":"📜","Scissors":"✂"};

function game(){
    const computerChoice = choices[Math.floor(Math.random()*3)];
let result = ""; 
if(userChoice === computerChoice){
    result = "its a tie! 🤝<br>Try again ❤";

}
else if(userChoice === "rock" && computerChoice === "Scissors"|| userChoice === "Paper" && computerChoice === "rock"|| userChoice === "Scissors" && computerChoice === "Paper"){
    result = `you win! 🎀<br> you choose ${emojis[userChoice]}<br> computer choose  ${emojis[computerChoice]}`;
    userScore++;
    
}
else{
   result = `computer win! 😒<br> computer choose ${emojis[computerChoice]}<br> you choose  ${emojis[userChoice]}`;
   computerScore++;
}
document.getElementById("result").innerHTML = result;
document.getElementById("score").innerHTML = `Score: you - ${userScore},computer - ${computerScore}`
}
