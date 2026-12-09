// Function without params
function add (){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}
add()
// Function with params
function add2(a, b){
    let c = a + b
    console.log(c)
}
add2(8, 4)
add2(7, 3)

function displayName(name){
    console.log(`Hello ${name}`)
}
displayName("Esther")
displayName("Gift")
displayName("Uzoma")
displayName("Mercy")
displayName("Bella")

function greet(name){
    return `WELCOME TO OUR SITE DEAR ${name}`
}
console.log(greet("Issabelle"));

// const greet = function(name){
//     return "Hi" + name;
// }

function ageChecker(age){
    if(age >= 18){
        return "You be Egboonn"
    }else {
        return "Small Pikin"
    }
}

console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18))
console.log(ageChecker(24))

// ARROW FUNCTION

// Regular:
function mutiply(a, b) {return a * b};

// Expression:
const mutiply2 = function(a, b) {return a * b};

// Arrow:
const mutiply3 = (a, b) => {return a * b};
// Arrrow functions with one line
const oneLine = (name) => `Hi!!! ${name}`
// Arrow functions with one parameter
const double = num => num * 2;

console.log(mutiply3(4,5))
console.log(oneLine("Samuel"))
console.log(double(4))

const grader = (score) =>{
    if (score >= 70){
        return "Grade A"
    }else if (score >= 50){
        return "Grade B"
    }else if (score >= 30){
        return "Grade C"
    }else {
        return "Grade F"
    }
}

console.log (grader(75))
console.log (grader(2))
console.log (grader(44))
console.log (grader(23))

// Global Scope
let schoolfees;
const payFees = () => {
    schoolfees =5000
    return schoolfees
}
console.log (payFees())
console.log ("This is School Fees" + schoolfees)

// Local Scope
const payFees2 = () => {
    let schoolfees2 = 5000
    return schoolfees2
}
console.log (payFees2())

