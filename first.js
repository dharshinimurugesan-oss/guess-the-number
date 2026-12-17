
    let guessNumber=document.getElementById("no");
    let result=document.getElementById("result");
    let score=document.getElementById("score");

    let randomNumber=Math.floor(Math.random()*10)+1;
    let points=10;

function Guess(){

    if (guessNumber.value == "") {
    alert("Please enter a number!");
    return;
 }

    let enteredNumber=Number(guessNumber.value)

    
    if (randomNumber == enteredNumber) {
    result.textContent = "Right✅";

    setTimeout(function() {
        alert("You WON..👏🎉");
    }, 100);
  }

    else {
    result.textContent = "Wrong❌";

    if (points > 0) {
        points = points - 1;
        score.textContent = "Current Score:" + points;
    }

    if (points == 0) {
        alert("You are Out..😩😭");
    }
}
}
   