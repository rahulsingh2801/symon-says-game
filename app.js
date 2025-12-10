let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "green", "blue"]

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();

    }



});

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash")
    }, 250)
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    // random btn choose

    let randomIdx = Math.floor(Math.random() * 4);
    // console.log(randomIdx)
    let randomClr = btns[randomIdx];
    // console.log(randomClr);
    let randomBtn = document.querySelector(`.${randomClr}`);
    // console.log(randomBtn);
    gameSeq.push(randomClr);
    console.log(gameSeq)
    btnflash(randomBtn);

}

function checkAns(idx){
    
    

    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        
        h2.innerHTML = `Game Over! your Score is <b>${level}</b> <br> press any key to start`;
         document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }
}

function btnpress() {
    let btn = this;
    btnflash(btn);

    let userClr = btn.getAttribute("id");
    userSeq.push(userClr);
    // console.log(userSeq)

    checkAns(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".btn");

for(allbtn of allBtns){
    allbtn.addEventListener("click",btnpress);
};

function reset(){
    started = false;

    level = 0;
    gameSeq = [];
    userSeq = [];
}

