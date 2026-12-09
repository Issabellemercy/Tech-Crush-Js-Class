// ASSIGNMENT 1
let age = 15;

if (age < 12){
    console.log("Your ticket price is 1000");
} else if (age <= 17){
    console.log("Your ticket price is 1500");
} else {
    console.log("Your ticket price is 2500")
}

// ASSIGNMENT 2
let temperature = 25;

if (temperature < 20) {
    console.log("It's cold.");
} else if (temperature <= 30) {
    console.log("The weather is warm.");
} else {
    console.log("It's hot.");
}

// ASSIGNMENT 3
let orderAmount = 35000;

if (orderAmount >= 50000) {
    console.log("Free delivery.");
} else if (orderAmount >= 20000) {
    console.log("Your delivery fee is ₦1,000.");
} else {
    console.log("Your delivery fee is ₦2,000.");
}

// ASSIGNMENT 4
let salary = 100000;
let yearsOfService = 7;
let bonus;

if (yearsOfService >= 10) {
    bonus = salary * 20 / 100;
} else if (yearsOfService >= 5) {
    bonus = salary * 10 / 100;
} else {
    bonus = 0;
}

console.log("Your bonus amount is ₦" + bonus);

// ASSIGNMENT 5
let waterLevel = 50;

if (waterLevel <= 20) {
    console.log("Water level is low.");
} else if (waterLevel <= 70) {
    console.log("Water level is moderate.");
} else {
    console.log("Water tank is almost full.");
}