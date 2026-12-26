//Array Methods

// Add an element
let studentName=["Abi","Pabi","kabi","sabi","kobi"];
studentName.push("Rabi");
studentName.unshift("jobi");
console.log(studentName);

// Remove an element

let fruits=["apple","banana","Orange","Mango","Grapes"];
fruits.pop(); // Removes the last element
fruits.shift(); // Removes the first element
console.log(fruits);

// Find an element

let numbers=[10,20,30,40,50];
console.log(numbers.includes(30));
console.log(numbers.indexOf(40));
console.log(numbers.find(num => num > 25));

// Transform an array

let arr=[1,2,3,4,5];
let newArr=arr.map(num => num * 2);
console.log(newArr);
let filterArr=arr.filter(num => num >5);
console.log(filterArr);
let filterArr1=newArr.filter(num => num >5);
console.log(filterArr1);
let reduceArr=newArr.reduce((sum,num )=> sum + num, 0);
console.log(reduceArr);
let reduceArr1=arr.reduce((sum,num)=> sum+ num, 0);
console.log(reduceArr1);

// String Methods - String concatenation

let name=" Javascript Programming ";
let result=name.trim();
console.log(result);
console.log(result.toUpperCase());
console.log(result.toLowerCase());

// Search in String
let string="Javascript is easy to learn";
console.log(string.includes("easy"));
console.log(string.indexOf("learn"));
console.log(string.startsWith("Javascript"));
console.log(string.endsWith("learn"));

// Extract the string
let str="Hello Javascript";
console.log(str.slice(0,5));
console.log(str.slice(6,16));
console.log(str.replace("Hello","Welcome"));

