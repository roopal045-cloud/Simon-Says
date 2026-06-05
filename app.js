console.log("SIMON GAME STARTED");

let gameSeq = [];
let userSeq = [];

let boxes = document.querySelectorAll(".box");
let h2 = document.querySelector("h2");
let resetbtn = document.querySelector("#reset-btn");

let colors = ["red", "blue", "green", "yellow"];

let started = false;
let level = 0;

for (let box of boxes) {
    box.addEventListener("click", function () {

        if (!started) {
            started = true;
            level = 0;
            gameSeq = [];
            userSeq = [];
            levelUp();
            return;
        }

        userPlay(this);
    });
}

function flash(btn) {
    btn.style.opacity = "0.3";

    setTimeout(() => {
        btn.style.opacity = "1";
    }, 200);
}

function levelUp() {

    userSeq = [];
    level++;

    h2.innerText = "Level " + level;

    let randColor = colors[Math.floor(Math.random() * 4)];
    gameSeq.push(randColor);

    let i = 0;

    let interval = setInterval(() => {

        flash(document.querySelector("#" + gameSeq[i]));
        i++;

        if (i >= gameSeq.length) {
            clearInterval(interval);
        }

    }, 600);
}

function userPlay(btn) {

    let color = btn.id;
    userSeq.push(color);

    flash(btn);

    check(userSeq.length - 1);
}

function check(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 800);
        }

    } else {
        h2.innerText = "Game Over - Click any box to restart";
        started = false;
    }
}

resetbtn.addEventListener("click", function () {

    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

    h2.innerText = "Press any box to start";
});