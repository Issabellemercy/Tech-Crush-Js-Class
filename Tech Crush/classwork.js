let gender = "female";

if (gender === "male"){
    console.log("You are Male")
} else if (gender === "female"){
    console.log("You are Female")
} else {
    console.log("You are Trans")
}

let arrayOfItems = ["Rice", "Beans", "Garri", "Yam"]

for (let items = 0; items < arrayOfItems.length; items++){
    console.log(`I need ${arrayOfItems[items]}`)
}

function sub(a, b){
    let c = a - b
    console.log(c)
}
sub(8, 4)

function div(d, e){
    let f = d / e
    console.log(f)
}
div(16, 4)

function mut(g, h){
    let i = g * h
    console.log(i)
}
mut(5, 5)

function mod(j, k){
    let l = j % k
    console.log(l)
}
mod(11, 3)

let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

// Question 1 : Display the first and last numbers
console.log(myNumbers[0]);
console.log(myNumbers[8]);

// Question 2 : Add 55 to the end of the array
myNumbers.push(55);
console.log(myNumbers);

// Qustion 3 : Remove the first number
myNumbers.shift();
console.log(myNumbers);

// Qusetion 4 : Add 5 to the beginning
myNumbers.unshift(5);
console.log(myNumbers);

// Question 5 : Use Foreach to print every number multiplied by 3
myNumbers.forEach(function(num) {
    console.log (num * 3)
});

// Question 6 : Use Map to create a new array containing every number mutiplied by 2
let nums = myNumbers.map((num) => {
    return num * 2;
});
console.log(nums);

// Question 7 : Use filter to create an array containing only numbers greater thaan 25
let filter = myNumbers.filter(function(fil) {
    return fil >= 25
});
console.log(filter);

// Question 8 : Use find to find the first number greater than 30
let find = myNumbers.find(function(fin) {
    return fin > 30
});
console.log(find);

// Question 9 : Use findindex to find the index of the first number greater than 30
let findi = myNumbers.findIndex(function(find) {
    return find > 30
});
console.log(findi);

// Questiom 10 : Display the final original array and its lenght
console.log(myNumbers);
console.log(myNumbers.length);