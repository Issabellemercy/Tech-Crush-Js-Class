for (let i = 1; i <= 5; i++) {
    console.log(i);
}

for (let x = 0; x <= 12; x++) {
    console.log(x);
}

for (let time = 0; time <= 20; time++) {
    console.log(`2 times ${time} = ${time * 2}`);
}

for (let z = 0; z <= 10; z++) {
    console.log(z);
}

let arrayOfNames = ["Esther", "John", "Josh", "Titi"];
console.log(arrayOfNames[0])
console.log(arrayOfNames[1])
console.log(arrayOfNames[2])
console.log(arrayOfNames[3])
console.log(arrayOfNames.length)
console.log(arrayOfNames)

for(let names = 0; names < arrayOfNames.length; names++) {
    console.log(arrayOfNames[names])
}

// While Loop

let attempt = 0;

while (attempt < 3) {
    console.log("Attempt number: " + (attempt + 1));
    attempt++;
}

let num = 1
while (num <= 5){
    console.log(num)
    num++;
}

let number = 10
while (number >= 0){
    console.log(number)
    number--;
}

let count = 1
while(count <= 12){
    console.log(`5 x ${count} = ${5 * count}`)
    count++;
}

let students = ["Esther", "John", "Josh", "Titi", "Dominion"];

let i = 0
while(i < students.length){
    console.log(students[i])
    i++;
}

