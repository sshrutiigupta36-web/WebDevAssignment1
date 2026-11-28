// Problem 2: Result Calculator
let studentName = "Shruti Gupta";
let marks1 = 82;
let marks2 = 76;
let marks3 = 91;

let total = marks1 + marks2 + marks3;
let percentage = total / 3;

console.log("Student Name: " + studentName);
console.log("Total Marks: " + total + " / 300");
console.log("Percentage: " + percentage.toFixed(2) + "%");

let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}
console.log("Grade: " + grade);

if (percentage > 80 && marks1 > 60 && marks2 > 60 && marks3 > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

let sum = 0;
console.log("Even numbers from 1 to 20:");
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    sum = sum + i;
  }
}
console.log("Sum of even numbers: " + sum);