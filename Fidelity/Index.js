
// setTimeout (function() {
//     console.log("Hello World!");
// }, 2000);

// FORMULAR FOR SET TIMEOUT
// set Timeout (function (),{},3000);


function greet() {
    console.log("Good Morning");
}
setTimeout(greet, 3000);

function ShowMessage() {
    setTimeout(function () {
        document.getElementById("show").innerHTML = "Hello World!";
    }, 1000);
};

setInterval(function () {
    console.log("Hello World");
}, 2000);

let number = 11;
let timer;

function StartCounter() {
    timer = setInterval(function () {
        number--;

        document.getElementById("counter").innerHTML = number;

        if (number === 0) {
            clearInterval(timer);

            alert("TIME IS UP");
        }
    }, 1000);
}

function StopInterval() {
    clearInterval(timer);
}

function OpenClock() {
    let time = new Date();

    let hour = time.getHours();
    let minutes = time.getMinutes();
    let second = time.getSeconds();

    document.getElementById("clock").innerHTML = `${hour} : ${minutes} : ${second}`;
}
setInterval(OpenClock, 1000);

let seconds = 0;
let milliseconds = 0;
let minutes = 0;
let hours = 0;

function startTimer() {

    document.getElementById("controls").style.display = "flex";
    document.getElementById("startButton").style.display = "none";

    timer = setInterval(function () {
        milliseconds++;

        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        document.getElementById("timer").innerHTML = `${hours} : ${minutes} : ${seconds} . ${milliseconds}`;

    }, 10);
}

function pauseTimer() {
    clearInterval(timer);

    document.getElementById("controls").style.display = "none";
    document.getElementById("startButton").style.display = "block";
}

function resetTimer() {
    let timer;
    clearInterval(timer);

    seconds = 0;
    milliseconds = 0;
    minutes = 0;
    hours = 0;

    document.getElementById("timer").innerHTML = "0 : 0 : 0 . 0";
    timer = setInterval(function() {

        milliseconds++;

        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

    }, 1000);

}