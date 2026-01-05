/**
 * 1. Given an object of students with marks, find the student names who scored more than 80.
	 const students = { Arun: 78, Meera: 85, Rahul: 92 };
 */
const students = { Arun: 78, Meera: 85, Rahul: 92 };

for (let value in students) {
  if (students[value] > 80) {
    console.log(value);
  }
}

/**
  * 2. Convert the following object into an array of key–value pairs.
	   const user = { id: 1, name: "Asha", role: "Admin" };
  */
const user = { id: 1, name: "Asha", role: "Admin" };

console.log(Object.entries(user));

/**
 *3. Count how many properties are present in an object without looping manually.
 */

const obj = {
  name: "sourav",
  age: 21,
  course: "MERN stack",
};
console.log(`number of proprties = ${Object.keys(obj).length}`);

/**
  * 4.Merge two objects using object methods (no loops).
	
  */
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3 };
console.log(Object.assign(obj1,obj2))
/**
 * 5. Check whether a given property exists in an object.
	const product = { name: "Phone", price: 12000 };
 */
const product = { name: "Phone", price: 12000 };

console.log("name" in Object ? `proprty exists` : "property not exists");

/**
 *  6. From an array of numbers, create a new array of only even numbers.
	[10, 15, 20, 25, 30]
 */

const numbers = [10, 15, 20, 25, 30];
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log(evenNumbers);

/**
 * 7.Convert an array of prices into prices with 18% GST added.
 */

const prices = [2000, 34343, 4556];
let price;
const afterAddingGst = prices.map((num) => {
  price = num * (18 / 100) + num;
  return price;
});

console.log(afterAddingGst);

/**
 * 8.Find the first number greater than 50 in an array.
 */

const numbers1 = [45, 67, 23, 56, 7645, 121, 23232, 44];

const first = numbers1.find((num) => num > 50);
console.log(first);

/**
 * 9.Check whether all elements are positive numbers.
 */

const array1 = [1, 2, 3, 4, -4, 6];

const checkPositive = array1.every((num) => num >= 0);
console.log(checkPositive ? "all positive" : "not all numbers positive");

/**
 * 10. Convert this array into a single string:
	["JavaScript", "is", "awesome"]
 */

const stringArray = ["JavaScript", "is", "awesome"];
console.log(stringArray.join(" "));

/**
 * 11. Remove duplicate values from an array.
	
 */

  const d=[1, 2, 2, 3, 4, 4, 5]

  const dupe=d.filter((item,index,d)=>d.indexOf(item)===index)

console.log(dupe)
/**
 * 12.Sort an array of numbers in descending order.
 */

const num = [1, 2, 3, 4, 6];
const descending = [...num].sort((a, b) => b - a);
console.log(descending);

/**
 * 13. Count how many times each element appears in an array.
	["apple", "banana", "apple", "orange", "banana"]
 */


const fruits = ["apple", "banana", "apple", "orange", "banana"];
const count = fruits.reduce((acc, crr, index, fruits) => {
 acc[crr]?acc[crr]+=1:acc[crr]=1
 return acc
}, {});
console.log(count);

/**
 * 14.From an array of objects, extract only names.
	  [{name:"Ravi", age:20}, {name:"Anu", age:22}]
 */
const array2 = [
  { name: "Ravi", age: 20 },
  { name: "Anu", age: 22 },
];
const names = array2.map((item) => item.name);
console.log(names);

/**
 * 15.Find the sum of all numbers in an array using a single method.
 */
const array3 = [1, 1, 2, 1, 1];
const sum = array3.reduce((sum, value) => (sum += value), 0);
console.log(sum);

/**
 *  16. Reverse a given string.
	"javascript"
 */
const string = "javascript";
console.log(string.split("").reverse().join(""));

/**
 * 17.Count how many times the letter "a" appears in a string.
 */
const strin1 = "qaaa";
let coun2t = 0;
for (let val in strin1) {
  if (strin1[val] === "a") {
    coun2t++;
  }
}
console.log(coun2t);

/**
 * 18.Check whether a string is a palindrome.
	"madam"
 */

const string2 = "madam";
const rev = string2.split("").reverse().join("");
console.log(rev === string2 ? "palindrome" : "not palindrome");

/**
 *  19. Capitalize the first letter of a string.
	"hello"
 */

const string3 = "hello";
console.log(string3.replace(string3[0], string3[0].toUpperCase()));

/**
 * 20.Convert "hello world" into "Hello World".
 */
// const string4='hello world'
// let newString=`${string4.replace(string4[0],string4[0].toUpperCase())} ${string4.replace(string4[6],string4[6].toUpperCase())} `
// console.log(string4)

/**
 * 21. Extract the domain name from an email address.
	"user@gmail.com"
 */
const email = "user@gmail.com";
const domain = email.slice(11);
console.log(domain);

/**
 * 22. Replace all spaces in a string with -.
	"learn javascript today"
 */

const string5 = "learn javascript today";
console.log(string5.split(" ").join("-"));

/**
 * 23.Check whether a string starts with "https".
 *
 */
const url = `https://github.com/Sourav4554/demo-jsPractical`;
console.log(
  url.startsWith("https") ? "start with https" : "not start with https"
);

/**
 * 24. Remove extra spaces from a string.
	"   welcome   home   "
 */
const str = "   welcome   home   ";
console.log(str.trim());

/**
 * 25.Find the longest word in a sentence.
	"JavaScript array methods are powerful"
 */
const str1 = "JavaScript array methods are powerful";

let str1Array = str1.split(" ");
let max = str1Array[0];

for (let value of str1Array) {
  if (max.length < value.length) {
    max = value;
  }
}
console.log(max);

/**
 * 26    26. Given a sentence, return an object showing word count.
	   "I love JavaScript and I love coding"
 */

const str2 = "I love JavaScript and I love coding";
const str2Array = str2.split(" ");
const count5 = str2Array.reduce((acc, crr, index) => {
  //   if(acc[crr]){
  //   acc[crr]+=1
  //   }else{
  //   acc[crr]=1
  //   }
  //  //acc[crr]?acc[crr]+=1:acc[crr]=1
   acc[crr]=(acc[crr] || 0)+1
    return acc
}, {});

console.log(count5);

/**
 * 27. From an array of users, find the names of users above age 18.
	[{name:"Amit", age:17}, {name:"Sara", age:21}]
 */

const a = [
  { name: "Amit", age: 17 },
  { name: "Sara", age: 21 },
];

const above = a.filter((item) => item.age > 18);
console.log(above);

/**
 *   28. Convert an object of prices into an array and apply 10% discount.
*/
const prices1 = {
  apple: 120,
  banana: 40,
  orange: 60
};

const discount=Object.entries(prices1).map(([item,price])=>{
 return {
 item,
 originalPrice:price,
 newPrice:price-price*0.10
 }
})

console.log(discount)

/**
 *  29. Find the most repeated character in a string.
 */


/**
 * 30. From a string, return an array of words with length greater than 4.
 */

const s2='hrlllo ed errfr eee rtrtt'

const st2Array=s2.split(' ')
let newarr=[]
for(let value of st2Array){
 if(value.length>4){
  newarr.push(value)
 }
}
console.log(newarr)