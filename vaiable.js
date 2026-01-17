const car = {
  make: "Honda",
  model: "CR-V",
  year: 2024
};

const person = {
  firstName: "Jane",
  lastName: "Doe",
  age: 30
};

const fruits = ["apple", "banana", "cherry", "date", "elderberry"];

console.log(`Type of 'person': ${typeof person}`);
console.log(`Type of 'fruits': ${typeof fruits}`);
console.log(`Type of 'firstName' property: ${typeof person.firstName}`);
console.log(`Type of 'age' property: ${typeof person.age}`);
console.log(`Type of the first element in 'fruits': ${typeof fruits[0]}`);

/* 
Expected output in the console:
Type of 'person': object
Type of 'fruits': object
Type of 'firstName' property: string
Type of 'age' property: number
Type of the first element in 'fruits': string
*/
