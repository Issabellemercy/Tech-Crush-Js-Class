try {
    // Code that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // This will cause an Error!
    console.log("This line will not run.");
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occured: " + error.message)
}

console.log("The program continues here.");