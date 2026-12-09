let age = 20;

if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

let score = 70;

if(score >= 70){
    console.log("Grade A");
}  else if(score >= 60){
    console.log("Grade B");
} else if(score >= 50){
    console.log("Grade C");
} else {
    console.log("Grade F");
}


let signUpName ="Esther";
let signUpPassword ="1234567";

if(signUpName === "Esther" && signUpPassword === "1234567"){
    console.log(`Welcome ${signUpName}`);
} else {
    console.log("Invalid Credentials");
}

let signName ="Bella";
let signPassword ="1234567";

if(signName === "Bella" && signPassword === "1234567"){
    console.log(`Welcome ${signName}`);
} else if(signName !== "Bella" || signPassword !== "1234567"){
    console.log("Invalid Credentials");
}

let votersCard = true;
let citizen = true;

if(votersCard && citizen){
    console.log("You are eligible to vote");
} else if(!votersCard){
    console.log("Get a voters card");
} else if(!citizen){
    console.log("Get the right citizenship");
}else{
    console.log("You are not eligible to vote");
}