
let num1 = (prompt("Enter 1st number:"));
let num2 = (prompt("Enter 2nd number:"));
let num3 = (prompt("Enter 3rd number:"));

let largest; 

if (num1 >= num2 && num1 >= num3) {
  largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
  largest = num2;
} else {
  largest = num3;
}

console.log("Sab se bara number hai: " + largest);