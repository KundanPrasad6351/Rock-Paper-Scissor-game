let UserScore=0;
let ComputerScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScore=document.querySelector("#user-score");
const compScore=document.querySelector("#computer-score");

const getCompChoice=()=>{                       // Math.random()   -->> random number 0 to 1
    const option=["rock","paper","scissors"];   // Math.random()*3 -->> random number 0 to 2 with decemal numbers
    const randIdx=Math.floor(Math.random()*3);  // Math.floor(Math.random()*3)  -->> random number 0 to 2 without decemal numbers 
    return option[randIdx];
};

const DrawGame=()=>{
    console.log("Game Draw");
    msg.innerText="GAME WAS DRAW, PLAY AGAIN";
    msg.style.backgroundColor="#081b31";
};
let userCount=0;
let compCount=0;
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        console.log("YOU WIN!");
        msg.innerText=`You win!, your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userCount++;
        userScore.innerText=userCount;
    }
    else{
        console.log("YOU LOSE");
        msg.innerText=`You lose!, your ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
        compCount++;
        compScore.innerText=compCount;
    }
}

const PlayGame=(userChoice)=>{
    console.log("User Choice is -",userChoice)
    const compChoice=getCompChoice();
    console.log("Computer Choice is -",compChoice);

    if(userChoice===compChoice){
        // Game Draw
        DrawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            // paper, scissors
            userWin= compChoice==="paper" ? false: true;      // if else statement (short cut)
        }
        else if(userChoice==="paper"){
            // rock, scissors
            userWin= compChoice==="scissors" ? false : true;
        }
        else{
            // rock, paper
            userWin= compChoice==="rock" ? false : true;
        }
        
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((val)=> {
    val.addEventListener("click",()=>{
        const userChoice=val.getAttribute("id");
        console.log(userChoice);
        PlayGame(userChoice);
    });
});