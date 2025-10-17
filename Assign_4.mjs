const button = document.getElementById("btn");
let click_count = document.getElementById("click_count");
let timer_display = document.getElementById("timer_display");
let count = 0;
let timer = 10;
let countdownID;
let timerStart = false;

//clicks

function click_counter(){

    count += 1;
    click_count.textContent = count;
    if (timerStart==false){
        timerStart = true;
        countdownID = setInterval(countdown, 1000);
        
    };

};

function countdown(){
    timer --;
    timer_display.textContent = timer;
    if (timer <= 0){
        clearInterval(countdownID);
        let score = count;
        let username = prompt("Enter a username: ")
        //fetch(highscore, username)
        addScore(username, score)
    };
};

// need to create fetch http://localhost:3000/?username=cahiel&highscore=20
// once i get result can loop over array and append to a table in html

button.addEventListener("click", click_counter);









