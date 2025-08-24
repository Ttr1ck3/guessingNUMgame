document.addEventListener("DOMContentLoaded", function() {
    const hintbox = document.querySelector(".hint");
    const guessInput = document.getElementById("guessInput"); 
    const guessButton = document.getElementById("guessButton");
    const guessedNumber = document.querySelector(".guessedNumber");
    const restartButton = document.getElementById("restartButton");
    let randomNumber = 0; 

    //start
    initGame();
    guessButton.addEventListener("click",function(){
        judgeNumber(Math.floor(guessInput.value));
    });

    guessInput.addEventListener("keyup",function(e){
        if(e.key === "Enter"){
            judgeNumber(Math.floor(guessInput.value));
        }
    });

    restartButton.addEventListener("click",function(){
       initGame();
       hintbox.textContent = "";
       guessedNumber.innerHTML = "";
       guessInput.disabled = false;
       guessButton.disabled = false;
    });


    function rmNumber() {
        randomNumber = Math.floor(Math.random()*100 + 1);
        console.log(randomNumber);
    }

    function initGame (){
        rmNumber();
    }

    function judgeNumber(guessNumber){
        guessInput.value = "";
        const task = document.createElement('li');
        task.innerHTML = `<label>${guessNumber}</label>`;
        guessedNumber.appendChild(task);
        console.log(`guessNumber:${guessNumber} ~ ${randomNumber}`);
        if (guessNumber >=1 && guessNumber <=100){
            if(guessNumber > randomNumber){
                hintbox.textContent = "Too high!";
            }else if(guessNumber < randomNumber){
                hintbox.textContent = "Too low!";
            }else if(guessNumber === randomNumber){
                hintbox.textContent = "Bingo! Tap restart button to play again!";
                guessInput.disabled = true;
                guessButton.disabled = true;
            }else{
                hintbox.textContent = "Error!";
            }
        }else{
            alert("The Code must be a integer between 1 and 100")
        }
    }
});


