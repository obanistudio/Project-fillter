const students = ["Feris", "Ade", null,{name: "Fabian", age: 25}, {name: "Noah",age: 20}] 

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

const fruits = ["Apple", "Banana", "Cherry", "Date"];

for (const fruit of fruits) {
  console.log(fruit);
}

let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}

function welcome() {
  console.log("Welcome!");
}

welcome();

function greetUser(name) {
  console.log(`Hello, ${name}`);
}

greetUser("Alice");

function addNumbers(num1, num2) {
  return num1 + num2;
}

const sum = addNumbers(5, 10);
console.log(sum);

const calculateRectangleArea = (length, width) => length * width;

const area = calculateRectangleArea(4, 5);
console.log(area);



