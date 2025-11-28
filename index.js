let str = "123";        
let num = Number(str);  
let result = num + 7;   

console.log(result);

function checkFalsy(value) {
    if (!value) {
      return "Invalid";
    }
    return "Valid";
  }
  
  console.log(checkFalsy(0));

  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      continue;
    }
  
    console.log(i); 
  }

  let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(function (num) {
  return num % 2 === 0;   
});

console.log(evenNumbers);

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergedArray = [...arr1, ...arr2];

console.log(mergedArray);

function getDayOfWeek(number) {
    let day;
    switch (number) {
      case 1:
        day = "Sunday";
        break;
      case 2:
        day = "Monday";
        break;
      case 3:
        day = "Tuesday";
        break;
      case 4:
        day = "Wednesday";
        break;
      case 5:
        day = "Thursday";
        break;
      case 6:
        day = "Friday";
        break;
      case 7:
        day = "Saturday";
        break;
      default:
        day = "Invalid number";
    }
    return day;
  }
  
  console.log(getDayOfWeek(2));

  const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);

console.log(lengths);

function checkDivisible(number) {
    if (number % 3 === 0 && number % 5 === 0) {
      return "Divisible by both";
    } else {
      return "Not divisible by both";
    }
  }
  console.log(checkDivisible(15));

  const square = (num) => num * num;
  console.log(square(5));

  const formatPerson = ({ name, age }) => `${name} is ${age} years old`;

const person = { name: 'John', age: 25 };
console.log(formatPerson(person));

function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
  }
  console.log(sumAll(1, 2, 3, 4, 5));

  function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  async function delayedSuccess() {
    await wait(3000); 
    return "Success";
  }
  delayedSuccess().then(message => console.log(message));

  function findLargest(arr) {
    return Math.max(...arr);
  }
  console.log(findLargest([1, 3, 7, 2, 4]));

  function getObjectKeys(obj) {
    const keys = [];
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) { 
        keys.push(key);
      }
    }
    return keys;
  }
  const user = { name: "John", age: 30 };
console.log(getObjectKeys(person));

function splitWords(str) {
    return str.split(" ");
  }
  console.log(splitWords("The quick brown fox"));




