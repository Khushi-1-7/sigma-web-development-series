console.log("Hey user its a faulty calculator");

let a = Number(prompt("Enter first number: "));
let b = Number(prompt("Enter second number: "));
let c = prompt("Which operation you want to perform (+, -, *, /): ");

if (Math.random() < 0.1) {
    // Faulty behavior (10% chance)
    if (c == "+") {
        console.log(a - b);
    } else if (c == "*") {
        console.log(a + b);
    } else if (c == "-") {
        console.log(a / b);
    } else {
        console.log(a ** b);
    }
} else {
    // Correct behavior (90% chance)
    if (c == "+") {
        console.log(a + b);
    } else if (c == "*") {
        console.log(a * b);
    } else if (c == "-") {
        console.log(a - b);
    } else {
        console.log(a / b);
    }
}