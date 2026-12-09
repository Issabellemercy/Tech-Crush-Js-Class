// const months = ["Mar", "Jan", "Apr", "Feb"];

// const monthsOrder = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// const sorted = months.toSorted((a, b) =>{
//     return monthsOrder.indexOf(a) - monthsOrder.indexOf(b);
// }


// );

// document.getElementById("demo").innerHTML = sorted.join (", ");


// const cars = ["Toyota", "Mercedes"," Lamborghini", "Bentley", "Bugatti"];

// let len = cars.length;



// let text = " ";

// for (let i = 1; i < len; i++ ){
// text += cars[i] + "<br>";
// }

// document.getElementById("demo").innerHTML =text;


// const cars = ["Toyota", "Mercedes"," Lamborghini", "Bentley", "Bugatti"];

// let i = 0;
// let text = "";

// while (cars[i]) { 
//     text += cars[i] + " <br>";
//     i++;
// }

// document.getElementById("demo").innerHTML = text;

// let myname = "Audu";
// let othername = "Daniel";

// let fullname = `I met with ${myname} he is doing well,however it seeems ${othername} is not.`;

// console.log(fullname);


let banner = document.querySelector(".all");

let cookie = document.getElementById("cookieIcon");


banner.style.display = "";

cookie.style.display = "none";


function disappear() {

    banner.style.display = "none";

    cookie.style.display = "flex";

}


function appear() {

    banner.style.display = "";

    cookie.style.display = "none";

}


document.querySelector(".customize").addEventListener("click", disappear);


document.querySelector(".reject").addEventListener("click", disappear);


document.querySelector(".accept").addEventListener("click", disappear);


cookie.addEventListener("click", appear);


function togglePassword(inputId, icon) {

    let input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";

        icon.textContent = "visibility_off";

    }

    else {

        input.type = "password";

        icon.textContent = "visibility";

    }

}


let visibilityButtons = document.querySelectorAll(".visibility-toggle");


visibilityButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let inputId = button.getAttribute("data-target");

        let icon = button.querySelector(".material-icons");

        togglePassword(inputId, icon);

    });

});


let registerForm = document.getElementById("registerForm");

let password = document.getElementById("password");

let confirmPassword = document.getElementById("confirmPassword");

let message = document.getElementById("message");


registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (password.value !== confirmPassword.value) {

        message.textContent = "Password incorrect";

        message.style.color = "darkred";
        message.style.fontWeight ="bold";

    }

    else {

        message.textContent = "Registration completed";

        message.style.color = "darkgreen";
        message.style.fontWeight ="bold";

    }

});

