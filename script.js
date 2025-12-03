'use script'

 let number=Math.trunc(Math.random()*20)+1;
 let score=20;
 let highscore=0;

 displayMessage=function(message){
    document.querySelector('.message').textContent=message;
 }

 displayScore=function(score){
    document.querySelector('.score').textContent=score;
 }


document.querySelector('.check').addEventListener('click',function(){
    const guess=Number(document.querySelector('.guess').value);

    if(guess=="")
    {
    //     document.querySelector('.message').textContent="no number 😣";

    displayMessage("no number 😣");
    }

    // else if(guess<number)
    // {
    //     if(score>1)
    //     {
    //         document.querySelector('.message').textContent="your guess is low📉";
    //         score--;
    //         document.querySelector('.score').textContent=score;
    //     }
    //     else{
    //         document.querySelector('.message').textContent="you lost the game😥";
    //         document.querySelector('.score').textContent=0;
    //     }
    
    // }
    // else if(guess>number)
    // {
    // if(score>1)
    //     {
    //         document.querySelector('.message').textContent="your guess is high📈";
    //         score--;
    //         document.querySelector('.score').textContent=score;
    //     }
    //     else{
    //         document.querySelector('.message').textContent="you lost the game😥";
    //         document.querySelector('.score').textContent=0;
    //     }
    
    // }
     else if(guess===number)
    {
        // document.querySelector('.message').textContent="hurray! your guess is correct 🎉";
    displayMessage("hurray! your guess is correct 🎉");


        document.querySelector('.number').textContent=number;


        document.querySelector('body').style.backgroundColor='#407bc7e1';

        if (score>highscore){
            highscore=score;
            document.querySelector('.highscore').textContent=highscore;
        }
    }
    else if(guess!==number){
        if(score>1){

        
        // document.querySelector('.message').textContent=guess>number?"your guess is high📈":"your guess is low📉";

        displayMessage(guess>number?"your guess is high📈":"your guess is low📉");

        score--;

        // document.querySelector('.score').textContent=score;

        displayScore(score);
        }

        else{
            // document.querySelector('.message').textContent="you lost the game😥";
            displayMessage("you lost the game😥");

            // document.querySelector('.score')=0;
            displayScore(0);
        }
    }

    
});

document.querySelector('.again').addEventListener('click',function(){

 number=Math.trunc(Math.random()*20)+1;
 score=20;

document.querySelector('body').style.backgroundColor='black';

// document.querySelector('.score').textContent=score;
displayScore(score);

// document.querySelector('.message').textContent="start guessing! 😎";

displayMessage("start guessing! 😎");

document.querySelector('.number').textContent='?';

document.querySelector('.guess').value='';
});