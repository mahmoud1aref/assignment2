//Q1
const result = Number("123") + 7;
console.log(result);


//Q2
function checkValue(value) {
  if (!value) return "Invalid";
  return value;
}
console.log(checkValue(0));


//Q3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}




//Q4
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);




//Q5
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

console.log(mergeArrays([1, 2, 3], [4, 5, 6]));




//6
function getDayName(num) {
  switch (num) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid";
  }
}
console.log(getDayName(2));



//Q7
const words = ["a", "ab", "abc"];
const lengths = words.map(word => word.length);
console.log(lengths);



//Q8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  if (num % 3 === 0) return "Divisible by 3";
  if (num % 5 === 0) return "Divisible by 5";
  return "Not divisible by 3 or 5";
}
console.log(checkDivisible(15));


//Q9
const square = num => num * num;
console.log(square(5));



//Q10
function formatPerson(person) {
  const name = person.name;
  const age = person.age;
  return name + " is " + age + " years old";
}
const person = { name: 'John', age: 25 };
console.log(formatPerson(person));

//Q11
function sum(a, b, c, d, e) {
  return a + b + c + d + e;
}
console.log(sum(1, 2, 3, 4, 5));


//Q12
function delayedSuccess() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayedSuccess().then(message => console.log(message));



//Q13
function findLargest(arr) {
  let largest = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  } 
  return largest;
}
console.log(findLargest([1, 3, 7, 2, 4]));





//Q14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));





//Q15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));



//=======================Q2======================


// Q1
// The forEach() method calls a function for each element in an array.
// The forEach() method is not executed for empty elements.

// he JavaScript for of statement loops through the values of an iterable object.
// It lets you loop over iterable data structures such as Arrays, Strings, Maps, NodeLists, and more


//====================================

//Q2
// Hoisting is JavaScript's default behavior of moving declarations to the top.

// var x; 
// x = 5; 
// elem = document.getElementById("demo");
// elem.innerHTML = x;     



//Temporal Dead Zone
// The variable is in a "temporal dead zone" from the start of the block until it is declared:
// carName = "Volvo";
// let carName;





// ===================================
//Q3
// == Used for value comparison.
// === Used for type as well as value comparison.











//==============================
//Q4
// try-catch is a way to handle errors so your program doesn't crash when something goes wrong.
// try {
//   const result = JSON.parse("invalid json");
//   console.log(result);
// } catch (error) {
//   console.log("Something went wrong:", error.message);}



//================================
//Q5
//conversion==============
// avaScript variables can be converted to a new variable and another data type:
// By the use of a JavaScript function
// Automatically by JavaScript itself
// Number("3.14")
// Number(Math.PI)
// Number(" ")
// Number("")

//======coercion===========
// Type coercion is the automatic conversion of values from one data type to another.
// Type coercion happens when you perform an operation on different data types, and the JavaScript engine tries to make them "fit" together.

// let result1 = ('5' + '2'); // = 52
// let result2 = ('5' - '2'); // = 3
