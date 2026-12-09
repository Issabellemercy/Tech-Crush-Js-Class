let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"];

console.log(students[0]);
console.log(students[1]);
console.log(students[2]);
console.log(students[3]);

// Lenght : How Many Items Are In The Array
console.log(students.length);

// Last Item Using Lenght
console.log(students[students.length - 1]);
console.log(students[4])

// Array Method
// Methods are in built function that are used to manipulate arrays
// Push() - Adds an item to the end of an array
students.push("Femi");
console.log(students);

// Pop() - Removes the last items from an array
students.pop();
console.log(students);

// Shift() - Removes the first items from an array
students.shift();
console.log(students);

// Unshift() - Add an item to the Begining of an array
// students.unshift(Ola);
// console.log(students);

// Higher order array methods
// Foreach
let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];

// Print each fruit
fruits.forEach(function(fruit) {
    console.log("I Love " + fruit)
});
fruits.forEach((fruit) => {
    console.log ("I Like " + fruit)
});

let arrayOfNums = [1, 2, 3, 4, 5, 6];
arrayOfNums.forEach((num) => {
    console.log(num * 2)
});

// Map Method
let doubleNums = arrayOfNums.map((num) => {
    return num * 2;
});
console.log(doubleNums); 

let prices = [500, 1200, 800, 3000];
// Add 10% VAT to every price
let pricesWithVAT = prices.map(function(price) {
    return price * 1.1
});

console.log(prices);
console.log(pricesWithVAT);

// Filter Method
const studScores = [22, 45, 78, 90, 34, 67, 88, 92, 35, 70];
// Filter our scores greater than or equal to 70
const passScores = studScores.filter(function(score) {
    return score >= 70
});
console.log(passScores);

// Filter our scores less than or equal to 70
const failScores = studScores.filter(function(score) {
    return score <= 70
});
console.log(failScores);

// Find Method

// Find first student who scored above 70
let topStudent = studScores.find(function(score) {
    return score > 70
});
console.log(topStudent);

// Find first student who scored below 70
let topStud = studScores.find(s => s < 70);
console.log(topStud);

// Findindex
let topStudentIndex = studScores.findIndex(s => s > 70);
console.log(topStudentIndex);