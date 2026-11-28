// document.querySelector("what you want").style.color = "";
// script tag prefered to be at the end of the folder(best practice),
//  you can edit it here to let it at the first like this:
// window.onload = function () {
//   document.querySelector("").style.color = "blue";
//   //as you want
// };

// const { createElement } = require("react");

// console.log(window) show every window function
// window.alert
// document.write('<h2>Test</h2>') old way to write inside it
//better way now is
// document.createElement('')

// console.error("err");
// console.table(["Osama", "ahmed", "Sayed"]);
// console.log("Hello from %cjs file", "color: red;");//use %c first
// you can edit the console ouput

// ES6, role: create a standard code that should work with most lanagues
// like `${}` is like c# and python

// /*
//   Data Types Intro
//   - String
//   - Number
//   - Array => Object
//   - Object
//   - Boolean
// */

// console.log("Osama Mohamed");
// console.log(typeof "Osama Mohamed");
// console.log(typeof 5000);
// console.log(typeof 5000.99);
// console.log(typeof [10, 15, 17]);
// console.log(typeof { name: "Osama", age: 17, country: "Eg" });
// console.log(typeof true);
// console.log(typeof false);
// console.log(typeof undefined);//not found
// console.log(typeof null);//type object

// /*
//   Variables Intro
//   - What Is Variable ?
//   - Why We Use Variables ?
//   - Declare A Variable And Use
//   - Syntax ( Keyword | Variable Name | Assignment Operator | Variable Value )
//   - Variable Without Var
//   - Multiple Variables In The Same Line
//   - Id And Global Variable
//   - Loosely Typed vs Strongly Typed
// */
// var user = "Sayed";
// console.log(user);
//you can also pick div with id and edit it and acces it  like:
//<div id = "hello">helloo</div>
//console.log(hello)//will print helloo
//note: declare first

// /*
//   Identifiers
//   - Name Conventions And Rules
//   - Reserved Words
// */
// var userName = "Sayed";
//camalCase is prefered one
// console.log(userName);

//
//
/*
  Var
  - Redeclare (Yes)
  - Access Before Declare (Undefined)
  - Variable Scope Drama [Added To Window] ()
  - Block Or Scope Function

  Let
  - Redeclare (No => Error) <=
  - Access Before Declare (Error)
  - Variable Scope Drama ()
  - Block Or Scope Function

  Const
  - Redeclare (No => Error)
  - Access Before Declare (Error)
  - Variable Scope Drama ()
  - Block Or Scope Function
*/

//
//
// /*
//   String Syntax + Character Escape Sequences
//   \ Escape + Line Continue
//   \n
// */
// console.log('Elzero Web "School"');
// console.log("Elzero Web 'School'");
// console.log("Elzero Web \"School\"");
// console.log('Elzero \\ Web \'School\'');
// console.log("Elzero \ this creates a new line
// Web \
// School");
// console.log("Elzero\nWeb\nSchool"); <==
// console.log(
//   "hello \
//     dude",
// );

//
//
// /*
//   Concatenation
// */
// let a = "We Love";
// let b = "JavaScript";
// document.write(a + " " + b);
// console.log(a, b);

//
//
/*
  Template Literals (Template Strings)
*/
// First Example
// let a = "We Love";
// let b = "JavaScript";
// let c = "And";
// let d = "Programming";
// console.log(a = " \"\" " + b +
// "\n" + c + " " + d);
// console.log(`${a} "" '' \\ ${b}
// ${c} ${d}`); //this called template literals and you can put "" noramlly
// // Second Example
// let title = "Elzero";
// let desc = "Elzero Web School";
// let markup = `
//   <div class="card">
//     <div class="child">
//       <h2>${title}</h2>
//       <p>${desc}</p>
//     </div>
//   </div>
// `; //you can't use "" to make these spaces without \ or use ${}
// document.write(markup);

//
//
/*
===========================================
== Variables And Concatenation Challenge ==
===========================================

[1] Create 3 Variables [Title, Desctiption, Date]
-- All In One Statement
-- Variable Name Must Be Two Words
-- Title Content Is "Elzero"
-- Description Content Is "Elzero Web School"
-- Date Content Is "25/10"
[2] Create Variable Contains Div And This Div Contains
-- H3 For Title
-- P For Paragraph
-- Span For Time
[3] Add This Card To Page 4 Times
[4] Use Template Literals For Concatenate

Extra
- Use ES6 Repeat
 */
// let Title = "Elzero";
// let Description = "Elzero Web School";
// let Date = "25/10";

// let container = `
// <div>
// <h3>${Title}</h3>
// <p>${Description}</p>
// <span>${Date}</span>
// </div>`;
// document.write(container.repeat(4));

//
//
/*
/*
  Arithmetic Operators
  + Addition
  - Subtraction
  * Multiplication
  / Division
  ** Exponentiation (ES7)
  % Modulus (Division Remainder)
  ++ Increment [ Post / Pre ]
  -- Decrement [ Post / Pre ]


console.log(10 + 20);
console.log(10 + "Osama");//will do conactenation, output: 10Osama

console.log(10 - 20);
console.log(10 - "Osama"); // NaN means Not a number, type of it is number !
console.log(typeof NaN);

console.log(10 * 20);
console.log(10 * -20);

console.log(20 / 5);
console.log(20 / 3);

console.log(2 ** 4); //means 2 * 2 * 2 * 2)

console.log(10 % 2);
console.log(11 % 2); // Remove 1 to make it 10, output:1

  ++ Increment [ Post / Pre ] like (post) x++ will print x then ++ , else (pre) ++x ++ then print x 
  -- Decrement [ Post / Pre ] same idea for this

*/

//
//
/* 
  - + Unary Plus [Return Number If Its Not Number]
  - - Unary Negation [Return Number If Its Not Number + Negates It]
  Tests
  - Normal Number
  - String Number
  - String Negative Number
  - String Text
  - Float
  - Hexadecimal Numeral System => 0xFF
  - null
  - false
  - true
 */

console.log(+100); //normal
console.log(+"100"); //returns a number
console.log(+"-100"); //returns a number
console.log(+"-10.5"); //returns a number
console.log(+0xff); //returns a number
console.log(+null); // 0
console.log(+false); // 0
console.log(+true); // 1
console.log(+"usual"); //returns a NaN
console.log(+"2usual"); //returns a NaN

console.log(-100);
console.log(-"100");
console.log(-"-100");
console.log(-"Osama");
console.log(-"15.5");
console.log(-0xff);
console.log(-null);
console.log(-false);
console.log(-true);
//gives a - before the num even with 0

console.log(Number("100")); //moves it to string

//
//
/*
  Type Coercion (Type Casting)
  - +
  - -
  - "" - 2
  - false - true
*/

// let a = "100";
// let b = 20;
// let c = true;

// console.log(a + b); //returns 1020 so change
// //a by +a or Number(a)
// //if - will work usual as numbers
// console.log(+a + b + c); //c will be 1, but if not +a will return true!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

//
//
/*
  Assignment Operators
*/
// let a = 10;

// a = a + 20;

// a = a + 70;

// a += 100; // a = a + 100

// a -= 50; // a = a - 50

// a /= 50; // a = a / 50

//
//
/*
//Challenge 1

let a = 10;
let b = "20";
let c = 80;

console.log(++a + +b++ + +c++ - +a++);//121 x, true = 100, a = 12, b = "20", c = 81
console.log(++a + -b + +c++ - -a++ + +a);//13 + -20 + 80 - -13 + 12 = 72
x,true = 100, a = 14, b = 21, c = 82
console.log(--c + +b + --a * +b++ - +b * a + --a - +true); 81 + 20 + (13*20) - (20*13) + 12 - 1 = 
s... x, 
true= 100

=> Note: b went casting didn't get back to be a string, as in the example!!!!!!!!!!!!!!!!!!!!!!!!!!

/*
  [++a] pre  [+] cast
  [++a]
  - Value:
  - Explain:
  [+]
  - Explain:

// Challenge 2

let d = "-100";
let e = "20";
let f = 30;
let g = true;

// Only Use Variables Value
// Do Not Use Variable Twice

console.log(-d * +e); // 2000
console.log(-d + ++g*++e + ++f); // 173 
*/

//
//
/*
  Number
  - Double Precision
  - Syntactic Sugar "_"
  - e
  - **
  - With Decimal
  - Number + BigInt
  - Number Min Value
  - Number Max Value
*/
console.log(1000000);
console.log(1_000_000); //Syntacitc Sugar makes it easir to look at
console.log(1e6); //e6 means 0 6 times
console.log(10 ** 6);
console.log(10 * 10 * 10 * 10 * 10 * 10);
console.log(1000000.0);

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_VALUE);
console.log(Number.MAX_VALUE + 23434343434); //will output the same number as the upper log

//
//
/*
  Number Methods
  - Two Dots To Call A Methods
  - toString()
  - toFixed()
  - parseInt()
  - parseFloat()
  - isInteger() [ES6]
  - isNaN() [ES6]
*/
console.log((100).toString());
// console.log(100..toString());//works also means 100.0
console.log((100.1).toString());
console.log((100.5555).toFixed(2)); //takes only 2 numbers next to the 100
//+100 or Numbder(100) or this
console.log(parseInt("100 lol")); //it is important here because it gets the number from usual text like this
//there is parseFloat also

console.log(Number.isInteger("100")); //false
console.log(Number.isInteger(100.5)); //false, it is float
console.log(Number.isInteger(100)); //true

console.log(Number.isNaN("hello " / 20)); //works when action like this but "hello" returns false!!!!!!!!!!!!!!

//
//
/*
  Math Object
  - round()
  - ceil()
  - floor()
  - min()
  - max()
  - pow()
  - random()
  - trunc() [Es6]
*/
// console.log(Math.round(99.2));//99
// console.log(Math.round(99.5));//100

// console.log(Math.ceil(99.2));//makes .2 one
// console.log(Math.floor(99.9));//makes .9 0 because of floor

// console.log(Math.min(10, 20, 100, -100, 90));
// console.log(Math.max(10, 20, 100, -100, 90));//max and min numbers could send array to it

// console.log(Math.pow(2, 4));//like 2 ** 4
// console.log(Math.random()); //random number
// console.log(Math.trunc(99.5)); // don't see .5, so returns 99

//
//
// /*
//   Number Challenge
// */

// let a = 100;
// let b = 2_00.5;
// let c = 1e2;
// let d = 2.4;

// // Find Smallest Number In All Variables And Return Integer
// console.log(Math.min(a, b, c, d));

// // Use Variables a + d One Time To Get The Needed Output
// console.log(Math.pow(a, 2) * Math.pow(d, 0)); // 10000

// // Get Integer "2" From d Variable With 4 Methods
// console.log(Math.floor(d));
// console.log(Math.trunc(d));
// console.log(Math.round(d));
// console.log(d.toFixed(0)); //or parseInt

// // Use Variables b + d To Get This Valus
// console.log((Math.trunc(b) / 3).toFixed(2) * Math.pow(d, 0)); // 66.67 => String
// console.log((Math.trunc(b) / 3).toFixed(0) * Math.pow(d, 0)); // 67 => Number

//
//
//
/*
  String Methods
  - Access With Index
  - Access With charAt()
  - length
  - trim()
  - toUpperCase()
  - toLowerCase()
  - Chain Methods
*/
/*
let theName = "  Ahmed  ";

console.log(theName);
console.log(theName[1]);
console.log(theName[5]);

console.log(theName.charAt(1));
console.log(theName.charAt(5));

console.log(theName.length);
console.log(theName.trim());

console.log(theName.toUpperCase());
console.log(theName.toLowerCase());

console.log(theName.trim().charAt(2).toUpperCase());
 */

//
//
//
/*
  String Methods
  - indexOf(Value [Mand], Start [Opt] 0)
  - lastIndexOf(Value [Mand], Start [Opt] Length)
  - slice(Start [Mand], End [Opt] Not Include End)
  - repeat(Times) [ES6]
  - split(Separator [Opt], Limit [Opt])
*/
/*
let a = "Elzero Web School";

console.log(a.indexOf("Web"));
console.log(a.indexOf("Web", 8));
console.log(a.indexOf("o")); // 5
console.log(a.lastIndexOf("o")); // 15

console.log(a.slice(2, 6));
console.log(a.slice(-5, -3)); //go from the oppsite side

console.log(a.repeat(5));//repeat it 5 times

console.log(a.split("", 6)); //split the word into array
//(a.split(""))takes every letter into an array
//(a.split(" ")) split on spaces
//(a.split(" ",2)) the limit of split
*/

//
//
//
/*
  String Methods
  - substring(Start [Mand], End [Opt] Not Including End)
  --- Start > End Will Swap
  --- Start < 0 It Start From 0
  --- Use Length To Get Last Character
  - substr(Start [Mand], Characters To Extract)
  --- Start >= Length = ""
  --- Negative Start From End
  - includes(Value [Mand], Start [Opt] Default 0) [ES6]
  - startsWith(Value [Mand], Start [Opt] Default 0) [ES6]
  - endsWith(Value [Mand], Length [Opt] Default Full Length) [ES6]
*/

let a123 = "Elzero Web School";

console.log(a123.substring(2, 6)); //takes from 2 postision to 6, same if (6,2)
// -10 means 0
console.log(a123.substring(a123.length - 5, a123.length - 4)); //print c

console.log(a123.substr(0, 6)); //you can let it 0 or from 0 to 6
console.log(a123.substr(17)); //return empty sapce
console.log(a123.substr(-5)); //moves 5 from back and you can add end

console.log(a123.startsWith("E")); //returns true
console.log(a123.startsWith("e", 2)); //false e isn't at position 2

console.log(a123.endsWith("e")); //false
console.log(a123.endsWith("o", 6)); //true, like start with

//
//
//
/*
  String Challenge
  All Solutions Must Be In One Chain
  You Can Use Concatenate
*/

let a2 = "Elzero Web School";

// Include This Method In Your Solution [slice, charAt]
console.log(a2.slice(a2.indexOf(a2.charAt(2)), 6)); // Zero

// 8 H
console.log(a2[13].toUpperCase().repeat(8)); // HHHHHHHH

// Return Array
console.log(a2.split(" ", 1)); // ["Elzero"]

// Use Only "substr" Method + Template Literals In Your Solution
console.log(`${a2.substr(0, 6)} ${a2.substr(11)}`); // Elzero School

// Solution Must Be Dynamic Because String May Changes
console.log(
  `${a2.charAt(0).toLocaleLowerCase()}${a2.substr(1, a2.length - 2).toLocaleUpperCase()}${a2.charAt(a2.length - 1).toLocaleLowerCase()}`,
); // eLZERO WEB SCHOOl

//
//
//
/*
  Comparison Operators
  - == Equal
  - != Not Equal

  - === Identical
  - !== Not Identical

  - > Larger Than
  - >= Larger Than Or Equal

  - < Smaller Than
  - <= Smaller Than Or Equal
*/
console.log(10 == "10"); //true, compare values only
console.log(10 != "10"); //false, compare values only

console.log(10 === "10"); //false, compare values and type called identical <=!!!
console.log(10 !== "10"); //true, compare values and type called identical <=!!!
console.log(10 !== 10); //false, compare values and type called identical <=!!!

//larger and smaller
// console.log(10 > 20);
// console.log(10 > 10);
// console.log(10 >= 10);
// console.log(10 < 20);
// console.log(10 < 10);
// console.log(10 <= 10);
console.log(typeof "Osama" === typeof "Ahmed");

//
//
//
/*
  Logical Operators
  - ! Not
  - && And
  - || Or
*/
// console.log(true);
// console.log(!true);
// console.log(!(10 == "10"));
// console.log(10 == "10" && 10 > 8 && 10 > 50);
// console.log(10 == "10" || 10 > 80 || 10 > 50);

//
//
//
/*
  Control Flow
  - if
  - else if
  - else

  if (Condition) {
    // Block Of Code
  }

*/
// let price = 100;
// let discount = true;
// let discountAmount = 30;
// let country = "KSA";

// if (discount === true) {
//   price -= discountAmount; // price = price - discountAmount
// } else if (country === "Egypt") {
//   price -= 40;
// } else if (country === "Syria") {
//   price -= 50;
// } else {
//   price -= 10;
// }
// console.log(price);

//
//
//
/*
 // Nested If


let price = 100;
let discount = false;
let discountAmount = 30;
let country = "Egypt";
let student = true;

if (discount === true) {

  price -= discountAmount;

} else if (country === "Egypt") {

  if (student === true) {

    price -= discountAmount + 30;

  } else {

    price -= discountAmount + 10;

  }

} else {

  price -= 10;

}

console.log(price); 
*/

//
//
//
/*
  Conditional (Ternary) Operator
*/

let theName = "Mona";
let theGender = "Female";
let theAge = 30;

if (theGender === "Male") {
  console.log("Mr");
} else {
  console.log("Mrs");
}

//
//
//
// Condition ? If True : If False or Short hand if

// theGender === "Male" ? console.log("Mr") : console.log("Mrs");

// let result = theGender === "Male" ? "Mr" : "Mrs";

// document.write(result);

// console.log(theGender === "Male" ? "Mr" : "Mrs");

// console.log(`Hello ${theGender === "Male" ? "Mr" : "Mrs"} ${theName}`);

// theAge < 20
//   ? console.log(20)
//   : theAge > 20 && theAge < 60
//     ? console.log("20 To 60")
//     : theAge > 60
//       ? console.log("Larger Than 60")
//       : console.log("Unknown");
// there is no best way use what matchs the stuation

//
//
//
/*
  Logical Or ||
  -- Null + Undefined + Any Falsy Value
  Nullish Coalescing Operator ??
  -- Null + Undefined
*/

let price;

console.log(`The price is ${price || "free"}`); //incase the price is null or undefined
//works for null, undefined, 0 <= !!!!!!

console.log(Boolean(100)); //true
console.log(Boolean(-100)); //true
console.log(Boolean(0)); //false
console.log(Boolean("")); //false
console.log(Boolean(null)); //false

let price2 = 0;
console.log(`The price is ${price2 ?? "free"}`);
//accepts and show the 0 and 1 <= !!!!!!

//
//
//
/*
  If Condition Challenge
*/

let a = 10;

if (a < 10) {
  console.log(10);
} else if (a >= 10 && a <= 40) {
  console.log("10 To 40");
} else if (a > 40) {
  console.log("> 40");
} else {
  console.log("Unknown");
}
a < 10
  ? console.log(10)
  : a >= 10 && a <= 40
    ? console.log("10 To 40")
    : a > 40
      ? console.log("> 40")
      : console.log("Unknown");

// Write Previous Condition With Ternary If Syntax

let st = "Elzero Web School";

if (typeof "????" === typeof "34") {
  console.log("Good1");
}

// W Position May Change
//note indexOf takes care of the difference between capatial and small letters
if (typeof "????" === typeof st.charAt(st.indexOf("w"))) {
  console.log("Good2");
}

if ("????" !== "string") {
  console.log("Good3");
}
// if ("????" === "number") {
//   console.log("Good4");
// }

// if ("????" === "ElzeroElzero") {
//   console.log("Good5");
// }

//
//
//
/*
  Switch Statement
  switch(expression) {
    Case 1:
      // Code Block
      break;
    Case 2:
      // Code Block
      break;
    Default:
      // Code Block
  }
  - Default Ordering
  - Multiple Match
  - ===
*/
// let day = "A";

// switch (day) {
//   default:
//     console.log("Unknown Day");
//     break;
//   case 0:
//     console.log("Saturday");
//     break;
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//   case 3:
//     console.log("Monday");
//     break;
// }

//
//
//
/*
  Switch Challenge
*/

let job = "Manager";
let salary = 0;

if (job === "Manager") {
  salary = 8000;
} else if (job === "IT" || job === "Support") {
  salary = 6000;
} else if (job === "Developer" || job === "Designer") {
  salary = 7000;
} else {
  salary = 4000;
}
switch (job) {
  case "Manager":
    salary = 8000;
    break;
  case "IT":
    salary = 6000;
    break;
  case "Support":
    salary = 6000;
    break;
  //   case "Developer" || "Designer": <= doesn't work !!!!
  case "Developer":
  case "Designer":
    salary = 7000;
    break;
  default:
    salary = 4000;
}

/*
  If Challenge
*/

let holidays = 0;
let money = 0;

switch (holidays) {
  case 0:
    money = 5000;
    console.log(`My Money is ${money}`);
    break;
  case 1:
  case 2:
    money = 3000;
    console.log(`My Money is ${money}`);
    break;
  case 3:
    money = 2000;
    console.log(`My Money is ${money}`);
    break;
  case 4:
    money = 1000;
    console.log(`My Money is ${money}`);
    break;
  case 5:
    money = 0;
    console.log(`My Money is ${money}`);
    break;
  default:
    money = 0;
    console.log(`My Money is ${money}`);
}
if (holidays === 0) {
  money = 5000;
  console.log(`My Money is ${money}`);
} else if (holidays === 1 || holidays === 2) {
  money = 3000;
  console.log(`My Money is ${money}`);
} else if (holidays === 3) {
  money = 2000;
  console.log(`My Money is ${money}`);
} else if (holidays === 4) {
  money = 1000;
  console.log(`My Money is ${money}`);
} else if (holidays === 5) {
  money = 0;
  console.log(`My Money is ${money}`);
} else {
  money = 0;
  console.log(`My Money is ${money}`);
}

//
//
//
/*
  Arrays
  - Create Arrays [Two Methods] new Array() + []
  - Access Arrays Elements
  - Nested Arrays
  - Change Arrays Elements
  - Check For Array Array.isArray(arr);
*/
// let myFriends = ["Ahmed", "Mohamed", "Sayed", ["Marwan", "Ali"]];

// console.log(`Hello ${myFriends[0]}`);
// console.log(`Hello ${myFriends[2]}`);
// console.log(`${myFriends[1][2]}`);// normal second [] for the string  <=!!!
// console.log(`Hello ${myFriends[3][1]}`);
// console.log(`${myFriends[3][1][2]}`);

// console.log(myFriends);
// myFriends[1] = "Gamal";
// console.log(myFriends);
// myFriends[3] = ["Sameh", "Ameer"];//can change the last array <=!!!
// console.log(myFriends);
// console.log(Array.isArray(myFriends));

//
//
//
/*
  Array Methods
  - Length
*/
// // Index Start From 0 [ 0, 1, 2, 3, 4 ]
// let myFriends = ["Ahmed", "Mohamed", "Sayed", "Alaa"];
// myFriends.length = 2;
// console.log(myFriends);//wow makes 2 elements <=!!!

//
//
//
/*
  Arrays Methods [Adding And Removing]
  - unshift("", "") Add Element To The First
  - push("", "") Add Element To The End
  - shift() Remove First Element From Array
  - pop() Remove Last Element From Array
*/
let myFriends = ["Ahmed", "Mohamed", "Sayed", "Alaa"];

// console.log(myFriends);

myFriends.unshift("Osama", "Nabil"); //like push, but adds them in the first
console.log(myFriends);

// myFriends.push("Samah", "Eman");

// console.log(myFriends);

let first = myFriends.shift(); //like pop, but from the frist
console.log(myFriends); //<=!!!!

// console.log(`First Name Is ${first}`);

// let last = myFriends.pop();

// console.log(myFriends);

// console.log(`Last Name Is ${last}`);

//
//
//
/*
  Arrays Methods [Search]
  - indexOf(Search Element, From Index [Opt])
  - lastIndexOf(Search Element, From Index [Opt])
  - includes(valueToFind, fromIndex [Opt]) [ES7]
*/

let myFriends2 = ["Ahmed", "Mohamed", "Sayed", "Alaa", "Ahmed"];

console.log(myFriends2);

console.log(myFriends2.indexOf("Ahmed"));
console.log(myFriends2.indexOf("Ahmed", 2));

console.log(myFriends2.lastIndexOf("Ahmed")); //<=!!!
console.log(myFriends2.lastIndexOf("Ahmed", -2));

console.log(myFriends2.includes("Ahmed"));
console.log(myFriends2.includes("Ahmed", 2));

if (myFriends2.lastIndexOf("Osama") === -1) {
  console.log("Not Found");
}

console.log(myFriends2.indexOf("Osama"));
console.log(myFriends2.lastIndexOf("Osama"));

//
//
//
/*
  Arrays Methods [Sort]
  - sort(Function [Opt])
  - reverse
*/

let myFriends3 = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

console.log(myFriends3);
console.log(myFriends3.sort().reverse());

/*
  Arrays Methods [Slicing]
  - slice(Start [Opt], End [Opt] Not Including End)
  --- slice() => All Array
  --- If Start Is Undefined => 0
  --- Negative Count From End
  --- If End Is Undefined || > Indexes => Slice To The End Array.length
  --- Return New Array
  - splice(Start [Mand], DeleteCount [Opt] [0 No Remove], The Items To Add [Opt])
  --- If Negative => Start From The End
*/

let myFriends4 = ["Ahmed", "Sayed", "Ali", "Osama", "Gamal", "Ameer"];

console.log(myFriends4);
console.log(myFriends4.slice()); //return the normal array
console.log(myFriends4.slice(1, 3)); //returns Sayed and ali, the end of it is 2 <=!!!
console.log(myFriends4.slice(-3)); //moves 3 from the last position or
console.log(myFriends4.slice(1, -3)); //means -4
console.log(myFriends4); // the same array as it is, the slice returns a new array

myFriends4.splice(0, 0, "Sameer"); //start, how many to delete, what to add, ...
//it returns the deleted value <=!!!
console.log(myFriends4);
myFriends4.splice(0, 2, "Ali");
console.log(myFriends4);

//
//
//
/*
  Arrays Methods [Joining]
  - concat(array, array) => Return A New Array
  - join(Separator)
*/
let myFriends5 = ["Ahmed", "Sayed", "Ali", "Osama", "Gamal", "Ameer"];
let myNewFriends = ["Samar", "Sameh"];
let schoolFriends = ["Haytham", "Shady"];

let arrFriends = myFriends5.concat(myNewFriends, schoolFriends); //simple concat <=!!!
// you can add items next to them like concat(arr1, arr2, what you want to add)
console.log(arrFriends);

console.log(arrFriends.join()); //add, between elements and print them
//you add what you want
console.log(arrFriends.join(" | ").toUpperCase()); //add | and makes the strings uppercase

//
//
//
/*
  Array Challenge
*/

let zero = 0;

let counter = 3;

let my = ["Ahmed", "Mazero", "Elham", "Osama", "Gamal", "Ameer"];

// Write Code Here

console.log(my.reverse().slice(my.indexOf("Osama"))); // ["Osama", "Elham", "Mazero", "Ahmed"];

console.log(my.slice(counter, my.indexOf("Ahmed"))); // ["Elham", "Mazero"]

console.log(`El${my[my.indexOf("Mazero")].substring(my.indexOf("Elham"))} `); // "Elzero"

console.log(
  `${my[my.indexOf("Mazero")].charAt(my.indexOf("Mazero"))}${my[
    my.indexOf("Mazero")
  ]
    .substring(my.indexOf("Ahmed"))
    .toUpperCase()}`,
); // "rO"

//
//
//
/*
  Loop
  - For
  for ([1] [2] [3]) {
    // Block Of Code
  }
*/
// for (let i = 0; i < 10; i++) {
//   console.log(i);
// }

//
//
//
/*
  Loop
  - Loop On Sequences
*/

let myFriends6 = [1, 2, "Osama", "Ahmed", 3, 4, "Sayed", 6, "Ali"];
let onlyNames = [];
for (let i = 0; i < myFriends6.length; i++) {
  if (typeof myFriends6[i] === "string") {
    //Note this should work only "string" <=!!!
    onlyNames.push(myFriends6[i]);
  }
}
console.log(onlyNames);

// console.log(myFriends[0]);
// console.log(myFriends[1]);
// console.log(myFriends[2]);
// console.log(myFriends[3]);
// console.log(myFriends[4]);

// for (let i = 0; i < myFriends.length; i++) {
//   console.log(myFriends[i]);
// }

//
//
//
/*
  Loop
  - Nested Loops
*/
// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];
// let colors = ["Red", "Green", "Black"];
// let models = [2020, 2021];
// for (let i = 0; i < products.length; i++) {
//   console.log("#".repeat(15));
//   console.log(`# ${products[i]}`);
//   console.log("#".repeat(15));
//   console.log("Colors: ");
//   for (let j = 0; j < colors.length; j++) {
//     console.log(`- ${colors[j]}`);
//   }
//   console.log("Models: ");
//   for (let k = 0; k < models.length; k++) {
//     console.log(`- ${models[k]}`);
//   }
// }

//
//
//
/*
  Loop Control
  - Break
  - Continue
  - Label
*/
let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];
let colors = ["Red", "Green", "Black"];

//break to break the loop and continue to skip a step

mainLoop: for (let i = 0; i < products.length; i++) {
  nestedLoop: for (let j = 0; j < colors.length; j++) {
    console.log(` - ${colors[j]}`);
    if (colors[j] == "Green") {
      break mainLoop; //labels allows you to control what loop you want with the label <=!!!
    }
  }
}

//
//
//
/*
  Loop For Advanced Example
*/
// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// let i = 0;
// for (;;) {
//   //means true, so infinte loop <=!!!
//   console.log(products[i]);
//   i++;
//   if (i === products.length) break;
// }

//
//
//
/*
  Products Practice
*/
// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// let colors = ["Red", "Green", "Blue"];
// let showCount = 3;
// document.write(`<h1>Show ${showCount} Products</h1>`);
// for (let i = 0; i < showCount; i++) {
//   document.write(`<div>`);
//   document.write(`<h3>[${i + 1}] ${products[i]}</h3>`);
//   for (let j = 0; j < colors.length; j++) {
//     document.write(`<p>${colors[j]}</p>`);
//   }
//   document.write(`<p>${colors.join(" | ")}</p>`);
//   document.write(`</div>`);
// }

//
//
//
/*
  Loop
  - While
*/
// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// let index = 0;
// while (index < products.length) {
//   console.log(products[index]);
//   index += 1;
// }

//
//
//
/*
  Loop
  - Do / While
*/
// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];
// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while (false);
// console.log(i);

//
//
//
/*
  Loop Challenge
*/

let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
let myEmployees = [
  "Amgad",
  "Samah",
  "Ameer",
  "Omar",
  "Othman",
  "Amany",
  "Samia",
  "Anwar",
];

document.write(`<br><div>We Have ${myAdmins.indexOf("Stop")} Admins</div>`);

for (let i = 0; i < myAdmins.length; i++) {
  if (myAdmins[i] === "Stop") break;
  document.write(
    `<hr><br><div>The admin for team ${i + 1} Is ${myAdmins[i]}</div>`,
  );
  document.write(`<h3>Team Members: </h3>`);
  let x = 0;
  for (let j = 0; j < myEmployees.length; j++) {
    if (myAdmins[i].charAt(0) === myEmployees[j].charAt(0)) {
      document.write(`<p>- ${++x} ${myEmployees[j]}</p>`);
    }
  }
}

//
//
//
/*
  Function
  - What Is Function ?
  - User-Defined vs Built In
  - Syntax + Basic Usage
  - Example From Real Life
  - Parameter + Argument
  - Practical Example
*/
// function sayHello(userName) {
//   console.log(`Hi ${userName}`);
// }
// sayHello("Osama");
// sayHello("Sayed");
// sayHello("Ali");

//
//
//
/*
  Function Advanced Examples
*/
// function sayHello(userName, age) {
//   if (age < 20) {
//     console.log(`App is Not Suitable For You`);
//   } else {
//     console.log(`Hello ${userName} Your Age is ${age}`);
//   }
// }
// sayHello("Osama", 38);
// sayHello("Sayed", 40);
// sayHello("Ali", 18);
// function generateYears(start, end, exclude) {
//   for (let i = start; i <= end; i++) {
//     if (i === exclude) {
//       continue;
//     }
//     console.log(i);
//   }
// }
// generateYears(1982, 2021, 2020);

//
//
//
/*
  Function
  - Return
  - Automatic Semicolon Insertion [No Line Terminator Allowed], let the result next to return keyword <=!!!
  - Interrupting, pasue the function <=!!!
*/
// function generate(start, end) {
//   for (let i = start; i <= end; i++) {
//     if (i === 15) {
//       return `Interrupting`;
//     }
//     console.log(i);
//   }
// }
// generate(10, 20);

//
//
//
/*
  Function
  - Default Function Parameters
  - Function Parameters Default [Undefined]
  - Old Strategies [Condition + Logical Or]
  - ES6 Method
*/
// function sayHello(username = "Unknown", age = "Unknown") {
//   // if (age === undefined) {
//   //   age = "Unknown";
//   // }
//   // age = age || "Unknown";
//   return `Hello ${username} Your Age Is ${age}`;
// }
// console.log(sayHello());

//
//
//
/*
  Function <=!!!
  - Rest Parameters
  - Only One Allowed
  - Must Be Last Element
*/
//javascript doesn't allow types I guess <=!!!
function sum(...numbers) {
  // numbers is an array
  sum = 0;
  for (i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}
console.log(sum(1, 2, 3));

//
//
//
/*
  Function Advanced Practice
  - Parameters
  - Default
  - Rest
  - Loop
  - Condition
*/
// function showInfo(us = "Un", ag = "Un", rt = 0, show = "Yes", ...sk) {<= should be written with order
//   document.write(`<div>`);
//   document.write(`<h2>Welcome, ${us}</h2>`);
//   document.write(`<p>Age: ${ag}</p>`);
//   document.write(`<p>Hour Rate: $${rt}</p>`);
//   if (show === "Yes") {
//     if (sk.length > 0) {
//       document.write(`<p>Skills: ${sk.join(" | ")}</p>`);
//     } else {
//       document.write(`<p>Skills: No Skills</p>`);
//     }
//   } else {
//     document.write(`<p>Skills Is Hidden</p>`);
//   }
//   document.write(`</div>`);
// }

// showInfo("Osama", 38, 20, "No", "Html", "CSS");

//
//
//
/*
  Function - Random Argument Challenge
  ====================================
  Create Function showDetails
  Function Accept 3 Parameters [a, b, c]
  Data Types For Info Is
  - String => Name
  - Number => Age
  - Boolean => Status
  Argument Is Random
  Data Is Not Sorted Output Depend On Data Types
  - Use Ternary Conditional Operator
*/

function showDetails(a, b, c) {
  let result = ""; //note you can remove let and use it out of function scope
  let name = "",
    age = 1,
    isHired = true;
  switch (typeof a) {
    case "string":
      name = a;
      break;
    case "number":
      age = a;
      break;
    case "boolean":
      isHired = a;
      break;
  }
  switch (typeof b) {
    case "string":
      name = b;
      break;
    case "number":
      age = b;
      break;
    case "boolean":
      isHired = b;
      break;
  }
  switch (typeof c) {
    case "string":
      name = c;
      break;
    case "number":
      age = c;
      break;
    case "boolean":
      isHired = c;
      break;
  }

  result += `Hello ${name}, You Age Is ${age}, ${
    isHired ? "You Are Available For Hire" : "You Are Not Available For Hire"
  }`;
  console.log(result);
}

showDetails("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"

//
//
//
/*
  Function
  - Anonymous Function
  - Calling Named Function vs Anonymous Function
  - Argument To Other Function
  - Task Without Name
  - SetTimeout
*/
//function doesn't have a name

let calc = function (num1, num2) {
  return num1 + num2;
}; //no it used like a normal varibale must be decalerd before using it
//note you can replace what after = with name of normal function
console.log(calc(1, 2));

//use it for this case
// document.getElementById("id of element").onclick = function () {}; <=!!!!!!
// setTimeout(function () {
//   console.log("Good after 2 seconds");
// }, 2000);

//
//
//
/*
  Function
  - Function Inside Function
  - Return Function
*/
/*
  Function
  - Function Inside Function
  - Return Function
*/
// Example 1
// function sayMessage(fName, lName) {
//   let message = `Hello`;
//   // Nested Function
//   function concatMsg() {
//     message = `${message} ${fName} ${lName}`;
//   }
//   concatMsg();
//   return message;
// }
// console.log(sayMessage("Osama", "Mohamed"));
// // Example 2
// function sayMessage(fName, lName) {
//   let message = `Hello`;
//   // Nested Function
//   function concatMsg() {
//     return `${message} ${fName} ${lName}`;
//   }
//   return concatMsg();
// }
// console.log(sayMessage("Osama", "Mohamed"));
// // Example 3
// function sayMessage(fName, lName) {
//   let message = `Hello`;
//   // Nested Function
//   function concatMsg() {
//     function getFullName() {
//       return `${fName} ${lName}`;
//     }
//     return `${message} ${getFullName()}`;
//   }
//   return concatMsg();
// }
// console.log(sayMessage("Osama", "Mohamed"));
//the idea that you can create a function inside a function and use it <=!!!

//
//
//
/*
  Function <=!!!!!!!!!!!!!!!!!
  - Arrow Function
  -- Regular vs Arrow [Param + No Param]
  -- Multiple Lines
*/
let print = function () {
  return 10;
};
let print2 = () => {
  return 10;
}; //arrow function that used in api <=!!!!!!!!!!!!!!!!!!!!!
let print3 = () => 10; //usual return if only one value to return
// let print4 = _ => 10;//works also _ instead of ()

let print5 = (num, pow) => num ** pow;
console.log(print5(2, 5));

//
//
//
/*
  Scope
  - Global The code And Local The function Scope
*/
var a3 = 1;
let b = 2;
function showText() {
  var a3 = 10;
  let b = 20;
  console.log(`Function - From Local ${a3}`);
  console.log(`Function - From Local ${b}`);
  //it use the local varibles first if there no local varibles, it will use the global<=!!!!!!
}
console.log(`From Global ${a3}`);
console.log(`From Global ${b}`);
showText();

//
//
//
/*
  Scope
  - Block Scope [If, Switch, For]
*/
var x = 10;
if (10 === 10) {
  let x = 50;
  console.log(`From If Block ${x}`);
  //like usual function from the logic
}
console.log(`From Global ${x}`);

//
//
//
/*
  Scope
  - Lexical Scope <=!!!!

  Search
  - Execution Context
  - Lexical Environment
*/
// function parent() {
//   let a = 10;
//   function child() {
//     console.log(a);
//     console.log(`From Child ${b}`);//can't access inner, outside ok <=!!!!!
//     function grand() {
//       let b = 100;
//       console.log(`From Grand ${a}`);
//       console.log(`From Grand ${b}`);
//     }
//     grand();
//   }
//   child();
// }
// parent();

//
//
//
/*
  Function Arrow Challenges
*/

// [1] One Statement In Function
// [2] Convert To Arrow Function
// [3] Print The Output [Arguments May Change]

let names = function (...names) {
  // Parameter ?
  return () => {
    //don't type names here as you will use what in the top
    for (let i = 0; i < names.length; i++) {
      names[i] = `[${names[i]}]`;
    }
    return "String ".concat(names.join(", ").concat(" => Done !"));
  };
};

console.log(names("Osama", "Mohamed", "Ali", "Ibrahim")()); //you must add () in this case <=!!!!!!
// String [Osama], [Mohamed], [Ali], [Ibrahim] => Done !

/* ================================= */

// [1] Replace ??? In Return Statement To Get The Output
// [2] Create The Same Function With Regular Syntax
// [3] Use Array Inside The Arguments To Get The Output
let myNumbers = [20, 50, 10, 60];
let calc2 = (one, two, ...nums) => {
  return 80;
};
console.log(calc2(10, 20, myNumbers)); // 80

//
//
//
/*
  Higher Order Functions
  ---> is a function that accepts functions as parameters and/or returns a function.

  - Map
  --- method creates a new array <=!!!!!!
  --- populated with the results of calling a provided function on every element
  --- in the calling array.

  Syntax map(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array => The Current Array

  Notes
  - Map Return A New Array

  Examples
  - Anonymous Function
  - Named Function

*/
// let myNums = [1, 2, 3, 4, 5, 6];
// let newArray = [];
// for (let i = 0; i < myNums.length; i++) {
//   newArray.push(myNums[i] + myNums[i]);
// }
// console.log(newArray);

let myNums = [1, 2, 3, 4, 5, 6];

let addSelf = myNums.map(function (currentElement) {
  return currentElement + currentElement;
});
console.log(addSelf); //<=!!!!!

let addSelf3 = myNums.map((c) => c + c);
console.log(addSelf3); //arrow function

function addition(ele) {
  return ele + ele; //arrow work with let ... not with usual case <=!!!
}
let addSelf4 = myNums.map((c) => addition(c));
console.log(addSelf4);

// let addSelf2 = myNums.map(function (currentElement, index, array) {
//   console.log(`Current Element => ${currentElement}`);
//   console.log(`Current Index => ${index}`);
//   console.log(`Array => ${array}`);
//   console.log(`This => ${this}`);
// }, 10);// to explain the functions <=!!!

//
//
//
/*
  Map
  - Swap Cases
  - Inverted Numbers
  - Ignore Boolean Value
*/

let swappingCases = "elZERo";
let invertedNumbers = [1, -10, -20, 15, 100, -30];
let ignoreNumbers = "Elz123er4o";

//map works with array only<=!!!!
let result = swappingCases
  .split("")
  .map((a) => (a === a.toUpperCase() ? a.toLowerCase() : a.toUpperCase()));
console.log(result);

// let sw = swappingCases
//   .split("")
//   .map(function (ele) {
//     // Condition ? True : False
//     return ele === ele.toUpperCase() ? ele.toLowerCase() : ele.toUpperCase();
//   })
//   .join("");

// Arrow Function Version

let inv = invertedNumbers.map(function (ele) {
  return -ele;
});

console.log(inv);

// let ign = ignoreNumbers
//   .split("")
//   .map((e) => (Number(e) ? "" : e.toString()))
//   .join(""); //returns 0 this way<=!!!!!!!!!!!!!!!!
let ign = ignoreNumbers
  .split("")
  .map(function (ele) {
    return isNaN(parseInt(ele)) ? ele : "";
  })
  .join("");
console.log(ign);

//
//
//
/*
  - Filter
  --- method creates a new array
  --- with all elements that pass the test implemented by the provided function.
  if true returns the element if false deosn't return it

  Syntax filter(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array => The Current Array
*/
let friends = ["Ahmed", "Sameh", "Sayed", "Asmaa", "Amgad", "Israa"];
let numbers = [11, 20, 2, 5, 17, 10];

let addMap = numbers.map((num) => {
  return num + num;
});
// let addFilter = numbers.filter((num) => {
//   return num + num;//can't be like this <=!!!!!
// });

let friendsFliter = friends.filter((friedname) => {
  // return friedname[0] === "A" ? true : false;
  return friedname.startsWith("A"); //if true returns that element, if false don't return
});
console.log(friendsFliter);

//
//
//
/*
  Filter
  - Filter Longest Word By Number
*/

// Filter Words More Than 4 Characters
let sentence = "I Love Foood Code Too Playing Much";

let smallWords = sentence
  .split(" ")
  .filter(function (ele) {
    return ele.length <= 4;
  })
  .join(" ");

console.log(smallWords);

// Ignore Numbers
// let ignoreNumbers = "Elz123er4o";

// let ign = ignoreNumbers
//   .split("")
//   .filter(function (ele) {
//     return isNaN(parseInt(ele));
//   })
//   .join("");

// console.log(ign);

// Filter Strings + Multiply
let mix = "A13BS2ZX";

let mixedContent = mix
  .split("")
  .filter((letter) => !isNaN(parseInt(letter))) //<=!!! be carful here
  .map((num) => num * num)
  .join("");

console.log(mixedContent);

//
//
//
/*
  - Reduce
  --- method executes a reducer function on each element of the array,
  --- resulting in a single output value.

  Syntax
  reduce(callBackFunc(Accumulator, Current Val, Current Index, Source Array) { }, initialValue)
  - Accumulator => the accumulated value previously returned in the last invocation
  - Current Val => The current element being processed in the array
  - Index => The index of the current element being processed in the array.
  ---------- Starts from index 0 if an initialValue is provided.
  ---------- Otherwise, it starts from index 1.
  - Array => The Current Array
*/

let nums = [10, 20, 15, 30];

let add = nums.reduce(
  (accumulator, current, index, array) => accumulator + current,
);
// let add = nums.reduce(function (acc, current, index, arr) {
//   console.log(`Acc => ${acc}`);
//   console.log(`Current Element => ${current}`);
//   console.log(`Current Element Index => ${index}`);
//   console.log(`Array => ${arr}`);
//   console.log(acc + current);
//   console.log(`#############`);
//   return acc + current;
// }, 5);//acc is the first, current is the current element with index 1 not 0<=!!!!
// you add initial value like 5 here

console.log(add);

//
//
//
/*
  Reduce
  - Longest Word
  - Remove Characters + Use Reduce
*/
let theBiggest = [
  "Bla",
  "Propaganda",
  "Other",
  "AAA",
  "Battery",
  "Test",
  "Propaganda_Two",
];
let check = theBiggest.reduce((accumulator, current) => {
  if (current.length > accumulator.length) return current;
  return accumulator;
});
console.log(check);

let removeChars = ["E", "@", "@", "L", "Z", "@", "@", "E", "R", "@", "O"];
let finalString = removeChars
  .filter((letter) => {
    return !letter.startsWith("@");
  })
  .join("");
console.log(finalString);

//
//
//
/*
  - forEach
  --- method executes a provided function once for each array element.

  Syntax forEach(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array - The Current Array

  Note
  - Doesnt Return Anything [Undefined]
  - Break Will Not Break The Loop
*/

let allLis = document.querySelectorAll("ul li");
let allDivs = document.querySelectorAll(".content div");

allLis.forEach(function (ele) {
  ele.onclick = function () {
    // Remove Active Class From All Elements
    allLis.forEach(function (ele) {
      ele.classList.remove("active");
    });
    // Add Active Class To This Element
    this.classList.add("active");
    // Hide All Divs
    allDivs.forEach(function (ele) {
      ele.style.display = "none";
    });
  };
});

//
//
//
/*
  Higher Order Functions Challenges

  You Can Use
  - ,
  - _
  - Space
  - True => 1 => One Time Only In The Code

  You Cannot Use
  - Numbers
  - Letters

  - You Must Use [Filter + Map + Reduce + Your Knowledge]
  - Order Is Not Important
  - All In One Chain

*/

let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z";

let solution = myString
  .split("")
  .filter((letter) => {
    return isNaN(parseInt(letter)) && !letter.startsWith(",");
  })
  .map((letter) => {
    return letter === "_" ? " " : letter === "Z" ? "" : letter;
  })
  .join("")
  .substring(1);

console.log(solution); // Elzero Web School

//
//
//
/*
  Object
  - Intro and What Is Object
  - Testing Window Object
  - Accessing Object
*/

let userObj = {
  // Properties
  theName: "Osama",
  theAge: 38,
  // Methods
  sayHello: function () {
    //note function is written in this way<=!!!!!
    return `Hello`;
  },
};

console.log(userObj.theName);
console.log(userObj.theAge);
console.log(userObj.sayHello());

//
//
//
/*
  Object
  - Dig Deeper
  - Dot Notation vs Bracket Notation
  - Dynamic Property Name
*/
let myVar = "country";
let user = {
  theName: "Osama",
  // "country": "Egypt",
  country: "Egypt",
};
console.log(user.theName);
// console.log(user["country"]); // also normal can be used by this way<=!!!!!!!!!!!
console.log(user.myVar); // returns undefined not valid<=!!!!!!!
console.log(user[myVar]); // user.country

//
//
//
/*
  Object
  - Nested Object And Trainings
*/
// let available = true;
// let user2 = {
//   name: "Osama",
//   age: 38,
//   skills: ["HTML", "CSS", "JS"],
//   available: false,
//   addresses: {
//     ksa: "Riyadh",
//     egypt: {
//       one: "Cairo",
//       two: "Giza",
//     },
//   },
//   checkAv: function () {
//     if (user2.available === true) {
//       return `Free For Work`;
//     } else {
//       return `Not Free`;
//     }
//   },
// };
// console.log(user2.name);
// console.log(user2.age);
// console.log(user2.skills);
// console.log(user2.skills.join(" | "));
// console.log(user2.skills[2]); // Access With Index
// console.log(user2.addresses.ksa);
// console.log(user2.addresses.egypt.one);
// console.log(user2["addresses"].egypt.one);
// console.log(user2["addresses"]["egypt"]);// <=!!!!
// console.log(user2["addresses"]["egypt"]["one"]);
// console.log(user.checkAv());

//
//
//
/*
  Object
  - Create With New Keyword new Object();
*/

let user3 = new Object({
  age: 20,
}); //new way to initialize <=!!!
console.log(user3);
user3.age = 38;
user3["country"] = "Egypt";
console.log(user3); // you can add parameters after decralation

user3.sayHello = function () {
  return `Hello`;
};

console.log(user3);
console.log(user3.age);
console.log(user3.country);
console.log(user3.sayHello());

//
//
//
/*
  Function this Keyword
  - this Introduction
  - this Inside Object Method
  --- When a function is called as a method of an object,
  --- its this is set to the object the method is called on.
  - Global Object
  - Test Variables With Window And This
  - Global Context
  - Function Context

  Search
  - Strict Mode
*/

// console.log(this);
// console.log(this === window);//true<=!!!

// myVar = 100;

// console.log(window.myVar);
// console.log(this.myVar);

// function sayHello() {
//   console.log(this);
//   return this;
// }
// sayHello();

// console.log(sayHello() === window);

// document.getElementById("cl").onclick = function () {
//   console.log(this);// this refers to the owner<=!!!
// };

// let user = {
//   age: 38,
//   ageInDays: function () {
//     console.log(this);
//     return this.age * 365;
//   },
// };

// console.log(user.age);
// console.log(user.ageInDays());

//
//
//
/*
  Object
  - Create Object With Create Method
*/

let user4 = {
  age: 20,
  doubleAge: function () {
    // return user4.age * 2;//this will leads to be 40 every obj created <=!!!
    return this.age * 2;
  },
};
console.log(user4);
console.log(user4.age);
console.log(user4.doubleAge());

let obj = Object.create({}); //<=!!!
obj.a = 100;
console.log(obj);

let copyObj = Object.create(user4);
copyObj.age = 50;
console.log(copyObj);
console.log(copyObj.age);
console.log(copyObj.doubleAge());

//
//
//
/*
  Object
  - Create Object With Assign Method
*/
// let obj1 = {
//   prop1: 1,
//   meth1: function () {
//     return this.prop1;
//   },
// };
// let obj2 = {
//   prop2: 2,
//   meth2: function () {
//     return this.prop2;
//   },
// };
// let targetObject = {
//   prop1: 100,
//   prop3: 3,
// };

// let finalObject = Object.assign(targetObject, obj1, obj2); // add properties as you want <=!!!!!

// finalObject.prop1 = 200;
// finalObject.prop4 = 4;
// console.log(finalObject);
// let newObject = Object.assign({}, obj1, { prop5: 5, prop6: 6 });
// console.log(newObject);

//
//
//
/*
  DOM
  - What Is DOM
  - DOM Selectors
  --- Find Element By ID
  --- Find Element By Tag Name
  --- Find Element By Class Name
  --- Find Element By CSS Selectors
  --- Find Element By Collection
  ------ title
  ------ body
  ------ images
  ------ forms
  ------ links
*/
// let myIdElement = document.getElementById("my-div");
// let myTagElements = document.getElementsByTagName("p");
// let myClassElement = document.getElementsByClassName("my-span");
// let myQueryElement = document.querySelector(".my-span");
// let myQueryAllElement = document.querySelectorAll(".my-span");
// console.log(myIdElement);
// console.log(myTagElements[1]);
// console.log(myClassElement[1]);
// console.log(myQueryElement);
// console.log(myQueryAllElement[1]);
// console.log(document.title);
// console.log(document.body);
// console.log(document.forms[0].one.value);
// console.log(document.links[1].href);

//
//
//
/*
  DOM [Get / Set Elements Content And Attributes]
  - innerHTML
  - textContent
  - Change Attributes Directly
  - Change Attributes With Methods
  --- getAttribute
  --- setAttribute

  Search
  - innerText
*/
// let myElement = document.querySelector(".js");

// console.log(myElement.innerHTML); //returns html with it's tag <=!!!!
// console.log(myElement.textContent); //returns the content inside the tags only

// myElement.innerHTML = "Text From <span>Main.js</span> File";
// myElement.textContent = "Text From <span>Main.js</span> File";
// document.images[0].src = "https://google.com";
// document.images[0].alt = "Alternate";
// document.images[0].title = "Picture";
// document.images[0].id = "pic";
// document.images[0].className = "img";
// //you can edit and add element attribute

// //edit them by this way
// let myLink = document.querySelector(".link");
// console.log(myLink.getAttribute("class"));
// console.log(myLink.getAttribute("href"));
// myLink.setAttribute("href", "https://twitter.com");
// myLink.setAttribute("title", "Twitter");

//
//
//
/*
  DOM [Check Attributes]
  - Element.attributes
  - Element.hasAttribute
  - Element.hasAttributes
  - Element.removeAttribute
*/
console.log(document.getElementsByTagName("p")[0].attributes);
let myP = document.getElementsByTagName("p")[0];
if (myP.hasAttribute("data-src")) {
  if (myP.getAttribute("data-src") === "") {
    myP.removeAttribute("data-src");
  } else {
    myP.setAttribute("data-src", "New Value");
  }
} else {
  console.log(`Not Found`);
}
if (myP.hasAttributes()) {
  console.log(`Has Attributes`);
}
if (document.getElementsByTagName("div")[0].hasAttributes()) {
  console.log(`Has Attributes`);
} else {
  console.log(`Div Has No Attributes`);
}

//
//
//
/*
  DOM [Create Elements]
  - createElement
  - createComment
  - createTextNode
  - createAttribute
  - appendChild
*/
// let myElement = document.createElement("div");
// let myAttr = document.createAttribute("data-custom");
// let myText = document.createTextNode("Product One");
// let myComment = document.createComment("This Is Div");

// myElement.className = "product";
// myElement.setAttributeNode(myAttr); //makes you can edit elements in the feature
// myElement.setAttribute("data-test", "Testing");

// // Append Comment To Element
// myElement.appendChild(myComment);

// // Append Text To Element
// myElement.appendChild(myText);

// // Append Element To Body
// document.body.appendChild(myElement);

//
//
//
/*
  DOM [Create Elements]
  - Practice Product With Heading And Paragraph
*/
let mainDiv = document.createElement("div");

console.log(mainDiv);
for (let i = 1; i <= 100; i++) {
  let cardDiv = document.createElement("div");
  let header = document.createElement("h3");
  let Paragraph = document.createElement("p");

  header.textContent = `Product ${i}`;
  Paragraph.textContent = `Paragraph ${i}`;

  header.appendChild(Paragraph);
  cardDiv.appendChild(header);
  cardDiv.appendChild(document.createElement("hr"));

  mainDiv.appendChild(cardDiv);
}
document.body.appendChild(mainDiv);

//
//
//
/*
  DOM [Deal With Childrens]
  - children
  - childNodes
  - firstChild
  - lastChild
  - firstElementChild
  - lastElementChild
*/

let myElement = document.querySelector("div");
console.log(myElement);
console.log(myElement.children[0]);
console.log(myElement.childNodes); //gives you the inner elements <=!!!

console.log(myElement.firstChild);
// console.log(myElement.lastChild);

console.log(myElement.firstElementChild); //skips all them and gives you the node

//
//
//
/*
  DOM [Events]
  - Use Events On HTML
  - Use Events On JS
  --- onclick
  --- oncontextmenu, the right click <=!!!!!!!
  --- onmouseenter, when hovers over it
  --- onmouseleave, when leaves it 

  --- onload
  --- onscroll
  --- onresize,resize the window

  --- onfocus
  --- onblur, to check it after user enters data
  --- onsubmit
*/
//you can use the events in html like onclick = 'what you want'
//or here by this
let myBtn = document.createElement("button");
myBtn.onclick = () => {
  console.log("clciked");
};

window.onscroll = () => {
  console.log("scrolling");
};

//
//
//
/*
  DOM [Events]
  - Validate Form Practice
  - Prevent Default
*/
// let userInput = document.querySelector("[name='username']");//<= way of getting it
// let ageInput = document.querySelector("[name='age']");

// document.forms[0].onsubmit = function (e) {
//   let userValid = false;
//   let ageValid = false;

//   if (userInput.value !== "" && userInput.value.length <= 10) {
//     userValid = true;
//   }

//   if (ageInput.value !== "") {
//     ageValid = true;
//   }

//   if (userValid === false || ageValid === false) {
//     e.preventDefault();
//   }
// };

// document.links[0].onclick = function (event) {
//   console.log(event);
//   event.preventDefault();//prevent the default event <=!!!!
// };

//
//
//
/*
  DOM [Events Simulation]
  - click
  - focus
  - blur
*/
// let one = document.querySelector(".one");
// let two = document.querySelector(".two");
// window.onload = function () {
//   two.focus();
// };
// one.onblur = function () {
//   document.links[0].click();
// };

//
//
//
/*
  DOM [Class List]
  - classList
  --- length
  --- contains
  --- item(index)
  --- add
  --- remove
  --- toggle
*/
// let element = document.getElementById("my-div");
// console.log(element.classList);
// console.log(typeof element.classList);
// console.log(element.classList.contains("osama"));
// console.log(element.classList.contains("show"));
// console.log(element.classList.item("3"));
// element.onclick = function () {
//   element.classList.toggle("show");//do the oppsite of the orignial state
// };

//
//
//
/*
  DOM [CSS]
  - style
  - cssText
  - removeProperty(propertyName) [Inline, Stylesheet]
  - setProperty(propertyName, value, priority)
*/
// let element = document.getElementById("my-div");
// element.style.color = "red";
// element.style.fontWeight = "bold";
// element.style.cssText = "font-weight: bold; color: green; opacity: 0.9";
// element.style.removeProperty("color");
// element.style.setProperty("font-size", "40px", "important");
// document.styleSheets[0].rules[0].style.removeProperty("line-height");
// document.styleSheets[0].rules[0].style.setProperty("background-color", "red", "important");
// this by using a stylesheet <=!!!!!!!

//
//
//
/*
  DOM [Deal With Elements]
  - before [Element || String]
  - after [Element || String]
  - append [Element || String] At the very beginning (first child inside the parent element).
  - prepend [Element || String] At the very end (last child inside the parent element).
  - remove
*/
// let element = document.getElementById("my-div");
// let createdP = document.createElement("p");
// element.after("add content here after the tag")<=!!!!
// element.remove();

//
//
//
/*
  DOM [Traversing]
  - nextSibling, next element
  - previousSibling
  - nextElementSibling, the next tag
  - previousElementSibling
  - parentElement
  //important to reach the elements you want <=!!!!
*/
// let span = document.querySelector(".two");
// console.log(span.parentElement);
// span.onclick = function () {
//   span.parentElement.remove();
// };

//
//
//
/*
  DOM [Cloning]
  - cloneNode(Deep)
*/
// let myP = document.querySelector("p").cloneNode(true);//take a copay of the element
// //true means take the element as it is
// //false take it without inner elements
// let myDiv = document.querySelector("div");
// myP.id = `${myP.id}-clone`;
// myDiv.appendChild(myP);

//
//
//
/*
  DOM [Add Event Listener]
  - addEventListener
  - Use Without On
  - Attach Multiple Events
  - Error Test

  Search
  - Capture & Bubbling JavaScript
  - removeEventListener
*/
// let myP = document.querySelector("p");
// // myP.onclick = one;
// // myP.onclick = two;
// // function one() {
// //   console.log("Message From OnClick 1");
// // }
// // function two() {
// //   console.log("Message From OnClick 2");
// // }
// // window.onload = "Osama";
// // myP.addEventListener("click", function () {
// //   console.log("Message From OnClick 1 Event");
// // });
// // myP.addEventListener("click", one);<=!!!!!!!!!!!!!
// // myP.addEventListener("click", two);
// // myP.addEventListener("click", "String"); // Error
// myP.onclick = function () {
//   let newP = myP.cloneNode(true);
//   newP.className = "clone";
//   document.body.appendChild(newP);
// };
// // let cloned = document.querySelector(".clone"); // Error
// // cloned.onclick = function () {
// //   console.log("Iam Cloned");
// // };
// document.addEventListener("click", function (e) {
//   if (e.target.className === "clone") {
//     console.log("Iam Cloned");
//   }
// });//to add event on element didn;t appear in page yet<=!!!!

//
//
//
//note createElement not attribute <=!!!!1
let mainDiv2 = document.createElement("div");
mainDiv2.style.cssText = `margin: 0;display:grid; grid-template-rows: auto 1fr auto`;

let header = document.createElement("div");
header.style.cssText =
  "width: 100%; display:flex; justify-content:space-between";
mainDiv2.appendChild(header);

let headerWord = document.createElement("h3");
headerWord.textContent = "Elzero";
headerWord.style.cssText = "padding:10px 5px; color:green;";
header.appendChild(headerWord);

let headerList = document.createElement("ul");
headerList.style.cssText = "padding:10px 5px;";
headerList.textContent = "Home About Service Contact";
header.appendChild(headerList);

let mainDiv2Content = document.createElement("div");
mainDiv2Content.style.cssText = `display:flex; width:100%; background:#eee; flex-wrap:wrap`;
mainDiv2.appendChild(mainDiv2Content);

for (let i = 1; i <= 15; i++) {
  let card = document.createElement("div");
  card.style.cssText = `display:grid; justify-content:center;
  algin-items:center; background-color:white; grid-template-rows:auto auto;
  width: 28%; padding:20px; margin:10px;`;
  let num3 = document.createElement("h2");
  num3.textContent = `${i}`;
  num3.style.cssText = "margin:auto";
  let word3 = document.createElement("span");
  word3.textContent = `Product`;
  card.appendChild(num3);
  card.appendChild(word3);

  mainDiv2Content.appendChild(card);
}

let footer = document.createElement("div");
footer.style.cssText = "width:100%; background-color:green; display:flex;";
let footerWord = document.createElement("h3");
footerWord.style.cssText = "color:white; margin:20px auto";
footerWord.textContent = "Copyright 2021";
footer.appendChild(footerWord);
mainDiv2.appendChild(footer);

document.body.appendChild(mainDiv2);

//
//
//
//
//
/*
  BOM [Browser Object Model]
  - Introduction
  --- Window Object Is The Browser Window
  --- Window Contain The Document Object
  --- All Global Variables And Objects And Functions Are Members Of Window Object
  ------ Test Document And Console
  - What Can We Do With Window Object ?
  --- Open Window
  --- Close Window
  --- Move Window
  --- Resize Window
  --- Print Document
  --- Run Code After Period Of Time Once Or More
  --- Fully Control The URL
  --- Save Data Inside Browser To Use Later
*/
window.document.title = "Hello JS";

//
//
//
// /*
//   BOM [Browser Object Model]
//   - alert(Message) => Need No Response Only Ok Available
//   - confirm(Message) => Need Response And Return A Boolean
//   - prompt(Message, Default Message) => Collect Data
// */

// // alert("Test");
// // console.log("Test");

// // let confirmMsg = confirm("Are You Sure?");

// // console.log(confirmMsg);

// // if (confirmMsg === true) {
// //   console.log("Item Deleted");
// // } else {
// //   console.log("Item Not Deleted");
// // }

// let promptMsg = prompt("Good Day To You?", "Write Day With 3 Characters");

// console.log(promptMsg);

//
//
//
/*
  BOM [Browser Object Model]
  - setTimeout(Function, Timeout, Additional Params)
  - clearTimeout(Identifier)
*/
// setTimeout(function () {
//   console.log("Msg");
// }, 3000);
// setTimeout(sayMsg, 3000);
// function sayMsg() {
//   console.log(`Iam Message`);
// }
// setTimeout(sayMsg, 3000, "Osama", 38);
// function sayMsg(user, age) {
//   console.log(`Iam Message For ${user} Age Is : ${age}`);
// }
// let btn = document.querySelector("button");
// btn.onclick = function () {
//   clearTimeout(counter);
// };
// function sayMsg(user, age) {
//   console.log(`Iam Message For ${user} Age Is : ${age}`);
// }
// let counter = setTimeout(sayMsg, 3000, "Osama", 38);//instaed of typing them in function scope <=!!!

//
//
//
// /*
//   BOM [Browser Object Model]
//   - setInterval(Function, Millseconds, Additional Params)
//   - clearInterval(Identifier)
// */
// // setInterval(function () {
// //   console.log(`Msg`);
// // }, 1000);
// // setInterval(sayMsg, 1000);
// // function sayMsg() {
// //   console.log(`Iam Message`);
// // }
// // setInterval(sayMsg, 1000, "Osama", 38);
// // function sayMsg(user, age) {
// //   console.log(`Iam Message For ${user} His Age Is: ${age}`);
// // }
// let div = document.querySelector("div");
// function countdown() {
//   div.innerHTML -= 1;
//   if (div.innerHTML === "0") {
//     clearInterval(counter);
//   }
// }
// let counter = setInterval(countdown, 1000);

//
//
//
/*
  BOM [Browser Object Model]
  - location Object
  --- href Get / Set [URL || Hash || File || Mail]
  --- host
  --- hash
  --- protocol
  --- reload()
  --- replace()
  --- assign()
*/
console.log(location); //generate all info about the location <=!!!
console.log(location.href); //the link you are in<=!!!

// location.href = "https://www.google.com/";//this will make it go to google website once opened<=!!!!!
// location.href = "/#section you want in your website or anthor website"; <=!!!

console.log(location.host); //host and port you are coming from
console.log(location.hostname); //name of website
console.log(location.protocol);
// location.protocol can be changed to what you want
//all are important <=!!!

console.log(location.hash); //check the hash ans know what the geust is coming from <=!!!
// location.reload(); easy reload might be used <=!!!

// location.replace() the page you are going to add will be removed from history <=!!!
// location.assign() the page didn't remove it from history, no replace <=!!!

//
//
//
/*
  BOM [Browser Object Model]
  - open(URL [Opt], Window Name Or Target Attr [Opt], Win Features [Opt], History Replace [Opt])
  - close(), closes only the windows that opened by JS <=!!!
  - Window Features
  --- left [Num]
  --- top [Num]
  --- width [Num]
  --- height [Num]
  --- menubar [yes || no]

  Search
  - Window.Open Window Features
*/
// setTimeout(function () {
//   window.open("", "_self", "", false);//self opens in the same website
// }, 2000);

// setTimeout(function () {
//   window.open(
//     "https://google.com",
//     "_blank",
//     "width=400,height=400,left=200,top=10",
//   );
// }, 2000);

//
//
//
/*
  BOM [Browser Object Model]
  - History API
  --- Properties
  ------ length
  --- Methods
  ------ back()
  ------ forward()
  ------ go(Delta) => Position In History

  Search [For Advanced Knowledge]
  - pushState() + replaceState()
*/
// history.back(); //back to last web opened
// history.forward(); // forwerd to next web was closed
// console.log(history);
// history.go(0); //reload
// history.go(-2);//back 2 websites, there are 2 does the oppsite
// //all are important

//
//
//
/*
  BOM [Browser Object Model]
  - stop()
  - print()
  - focus()
  - scrollTo(x, y || Options)//supported in safari browser  
  - scroll(x, y || Options)//not supported with safari browser
  //both means go from x to y 
  - scrollBy(x, y || Options)//add and scroll y space from the current position
*/

// let myNewWindow = window.open("https://google.com", "", "width=500,height=500");

// window.scrollTo({
//   left: 500,
//   top: 200,
//   behavior: "smooth"//make it smooth <=!!!
// });

//
//
//
/*
  BOM [Browser Object Model]
  - Practice => Scroll To Top
  - scrollX [Alias => PageXOffset]
  - scrollY [Alias => PageYOffset]
*/
// console.log(window.scrollX === window.pageXOffset);
// let btn = document.querySelector("button");
// window.onscroll = function () {
//   if (window.scrollY >= 600) {
//     btn.style.display = "block";
//   } else {
//     btn.style.display = "none";
//   }
// };
// btn.onclick = function () {
//   window.scrollTo({
//     left: 0,
//     top: 0,
//     behavior: "smooth",
//   });
// };
//Important to apply the button when scrolling <=!!!
window.onload = () => {
  window.scroll({ top: 400000 });
};

//
//
//
/*
  BOM [Browser Object Model]
  Local Storage
  - setItem
  - getItem
  - removeItem
  - clear
  - key

  Info
  - No Expiration Time
  - HTTP And HTTPS
  - Private Tab
*/
//like save all the data in the app evem after closing and opening the app
//all localStorage Info is important <=!!!

//set
// window.localStorage.setItem("mycolor", "lightblue");
// window.localStorage.myfontweight = "bold"; //enter the name key directly
// window.localStorage["fontSize"] = "20px";

// //get
// console.log(window.localStorage.getItem("mycolor"));
// console.log(window.localStorage.mycolor);
// console.log(window.localStorage["mycolor"]);

// //use
// // document.body.style.backgroundColor = window.localStorage.getItem("mycolor");

// //remove
// window.localStorage.removeItem("mycolor");

// //remove all
// // window.localStorage.clear();

// //get key
// console.log();

// console.log(window.localStorage); //gives you all the localStorage data
// //type of it is object
// console.log(typeof window.localStorage);

//
//
//
/*
  BOM [Browser Object Model]
  Local Storage Practice
*/
// let lis = document.querySelectorAll("ul li");
// let exp = document.querySelector(".experiment");
// if (window.localStorage.getItem("color")) {
//   // If There Is Color In Local Storage
//   // [1] Add Color To Div
//   exp.style.backgroundColor = window.localStorage.getItem("color");
//   // [2] Remove Active Class From All Lis
//   lis.forEach((li) => {
//     li.classList.remove("active");
//   });
//   // [3] Add Active Class To Current Color
//   document.querySelector(`[data-color="${window.localStorage.getItem("color")}"]`).classList.add("active");
//  //anthor way to select <=!!!
//}
// lis.forEach((li) => {
//   li.addEventListener("click", (e) => {
//     // console.log(e.currentTarget.dataset.color);
//     // Remove Active Class From all Lis
//     lis.forEach((li) => {
//       li.classList.remove("active");
//     });
//     // Add Active Class To Current Element
//     e.currentTarget.classList.add("active");
//     // Add Current Color To Local Storage
//     window.localStorage.setItem("color", e.currentTarget.dataset.color);
//     // Change Div Background Color
//     exp.style.backgroundColor = e.currentTarget.dataset.color;
//   });
// });

//
//
//
/*
  BOM [Browser Object Model]
  Session Storage
  - setItem
  - getItem
  - removeItem
  - clear
  - key

  Info
  - New Tab = New Session
  - Duplicate Tab = Copy Session
  - New Tab With Same Url = New Session
*/
// window.localStorage.setItem("color", "red");
// window.sessionStorage.setItem("color", "blue");
//they are both different
// document.querySelector(".name").onblur = function () {
//   // console.log(this.value);
//   window.localStorage.setItem("input-name", this.value);
// };

//
//
//
//BOM Challenge
let taskform = document.querySelector(".task-form");
let tasksList = document.querySelector(".tasks-list");
let taskText = document.querySelector(".task-text");
let currentTime = "";

function taskSentenceElement(taskSentence = "-1") {
  let taskSentenceElement = document.createElement("div");
  if (taskSentence !== "-1") {
    taskSentenceElement.textContent = taskSentence;
  } else {
    taskSentenceElement.textContent = taskText.value;
    currentTime = `${Date.now()}`; //the most suitable <=!!!
    console.log(currentTime);
    window.localStorage.setItem(`d${currentTime}`, taskText.value);
    taskText.value = "";
  }
  if (taskSentenceElement.textContent === "") {
    return "-1";
  }
  return taskSentenceElement;
}

function deleteButton() {
  // let deleteButton = document.createElement("input[type = \"buttonn\"]")
  let deleteButton = document.createElement("input");
  deleteButton.type = "button";
  deleteButton.value = "delete";
  deleteButton.classList.add("delete-button");
  deleteButton.style.cssText = `background-color:red;
        padding:2px;
        color:white;
        border:none;
        border-radius:4px;
        cursor:pointer;`;

  deleteButton.addEventListener("click", (e) => {
    localStorage.removeItem(e.target.parentElement.className);
    e.target.parentElement.remove();
  });
  return deleteButton;
}

function Task(taskSentenceList = "-1", key = "-1") {
  let taskSentence; //can be like this without declaring it
  if (taskSentenceList !== "-1") {
    taskSentence = taskSentenceElement(taskSentenceList);
  } else {
    taskSentence = taskSentenceElement(); //can't be the same name
  }
  if (taskSentence === "-1") {
    window.alert("Task can't be empty");
    return;
  }
  let task = document.createElement("div");
  task.style.cssText = `background-color:white;border-radius:10px;display:flex;
          justify-content: space-between;
          flex-direction: row;
          font-size: 20px;
          padding: 10px;`;
  if (key != "-1") {
    task.classList.add(key);
  } else {
    task.classList.add(`d${currentTime}`);
  }
  task.appendChild(taskSentence);
  task.appendChild(deleteButton());
  return task;
}

function addTask() {
  tasksList.appendChild(Task());
  console.log(window.localStorage);
}

taskform.addEventListener("submit", (e) => {
  e.preventDefault(); //important so not reload after every submit as we don't need it<=!!!
  addTask();
});

window.onload = function () {
  for (i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    if (window.localStorage.getItem(key) !== null) {
      tasksList.appendChild(Task(window.localStorage.getItem(key), key));
    }
  }
};

//
//
//
/*
  Destructuring
  " is a JavaScript expression that allows us to extract data from arrays,
    objects, and maps and set them into new, distinct variables. "
  - Destructuring Array
*/
//all is important<=!!!
let a4 = 1;
let b3 = 2;
let c = 3;
let d = 4;
let myFriends7 = ["Ahmed", "Sayed", "Ali", "Maysa"];
// let [A, B, C, D] = myFriends7;//here you made a destructuring A is Ahmed and so on
[a3, b3, c] = myFriends7; // d still 4
//if you add number of elements more than array numbers will take undefined
//so you can add a value for it instead of undefined
[a3, b3, c, d, e = "Lol"] = myFriends7;
[, , , d] = myFriends7; //here d will be only changed

//
//
//
/*
  Destructuring
  - Destructuring Array Advanced Examples
*/
let myFriends8 = [
  "Ahmed",
  "Sayed",
  "Ali",
  ["Shady", "Amr", ["Mohamed", "Gamal"]],
];
// console.log(myFriends[3][2][1]);
let [, , , [a8, , [, b4]]] = myFriends8; //you destruct them as usual array
console.log(a8, b4);

//
//
//
/*
  Destructuring
  - Destructuring Array => Swapping Variables
*/
let book = "Video";
let video = "Book";
// // Save Book Value In Stash
// let stash = book; // Video
// // Change Book Value
// book = video; // Book
// // Change Video Value
// video = stash; // Video
[book, video] = [video, book]; //easier way than usual swap <=!!!
console.log(book);
console.log(video);

//
//
//
//
/*
  Destructuring
  - Destructuring Object
*/
//all is important <=!!!
const user2 = {
  theName: "Osama",
  theAge: 39,
  theTitle: "Developer",
  theCountry: "Egypt",
};

// console.log(user.theName);
// console.log(user.theAge);
// console.log(user.theTitle);
// console.log(user.theCountry);

// let theName = user.theName;
// let theAge = user.theAge;
// let theTitle = user.theTitle;
// let theCountry = user.theCountry;

// console.log(theName);
// console.log(theAge);
// console.log(theTitle);
// console.log(theCountry);

// ({ theName, theAge, theTitle, theCountry } = user);//include them in () for assignment<=!!!
const { theName2, theAge2, theCountry } = user; //another way <=!!!
//you didn't use the order you call them by name not like the usual array<=!!!
console.log(theName2);
console.log(theAge2);
console.log(theCountry);

//
//
//
/*
  Destructuring
  - Destructuring Object
  --- Naming The Variables
  --- Add New Property
  --- Nested Object
  --- Destructuring The Nested Object Only
*/

const user5 = {
  theName: "Osama",
  theAge: 39,
  theTitle: "Developer",
  theCountry: "Egypt",
  theColor: "Black",
  skills: {
    html: 70,
    css: 80,
  },
};
const {
  theName: n,
  skills: { html: h },
} = user5; //here you change the usual name to n
//you can also add element from here, but if it is in the object, it will not change (like array destructuring )
console.log(user5.theName, n); //both will print Osama
console.log(h);
const { html, css } = user5.skills;

//
//
//
/*
  Destructuring
  - Destructuring Function Parameters
*/
// const user6 = {
//   theName: "Osama",
//   theAge: 39,
//   skills: {
//     html: 70,
//     css: 80,
//   },
// };
// showDetails(user6);
// // function showDetails(obj) {
// //   console.log(`Your Name Is ${obj.theName}`);
// //   console.log(`Your Age Is ${obj.theAge}`);
// //   console.log(`Your CSS Skill Progress Is ${obj.skills.css}`);
// // }
// function showDetails({ theName: n, theAge: a, skills: { css: c } } = user6) {
//   console.log(`Your Name Is ${n}`);
//   console.log(`Your Age Is ${a}`);
//   console.log(`Your CSS Skill Progress Is ${c}`);
// }//using usual destructuring in function

//
//
//
/*
  Destructuring
  - Destructuring Mixed Content
*/
// const user = {
//   theName: "Osama",
//   theAge: 39,
//   skills: ["HTML", "CSS", "JavaScript"],
//   addresses: {
//     egypt: "Cairo",
//     ksa: "Riyadh",
//   },
// };
// const {
//   theName: n,
//   theAge: a,
//   skills: [, , three],
//   addresses: { egypt: e },
// } = user;
// console.log(`Your Name Is: ${n}`);
// console.log(`Your Age Is: ${a}`);
// console.log(`Your Last Skill Is: ${three}`);
// console.log(`Your Live In: ${e}`);

//
//
//
/*
  Destructuring
  - Challenge
*/
let chosen = 1;
let myFriends9 = [
  { title: "Osama", age: 39, available: true, skills: ["HTML", "CSS"] },
  { title: "Ahmed", age: 25, available: false, skills: ["Python", "Django"] },
  { title: "Sayed", age: 33, available: true, skills: ["PHP", "Laravel"] },
];

switch (chosen) {
  case 1:
    let [
      {
        title,
        age,
        available,
        skills: [, css],
      },
    ] = myFriends9;
    console.log(title, age, `${available ? "" : "not"} available`, css);
    break;
  case 2:
    let [
      ,
      {
        title: t,
        age: a,
        available: av,
        skills: [, css2],
      },
    ] = myFriends9;
    console.log(t, a, `${av ? "" : "not"} available`, css2);
    break;
  case 3:
    let [
      ,
      ,
      {
        title: t2,
        age: a2,
        available: av2,
        skills: [, css3],
      },
    ] = myFriends9;
    console.log(t2, a2, `${av2 ? "" : "not"} available`, css3);
    break;
  default:
    break;
}
//switch in js all share same scope <=!!!
//can be let { title, age, available, skills: [first, last] } = myFriends[chosen - 1];
//better <=!!!

//
//
//
//
/*
  - Set Data Type
  Syntax: new Set(Iterable)
  -- Object To Store Unique Values
  -- Cannot Access Elements By Index

  Properties:
  - size

  Methods:
  - add
  - delete
  - clear
  - has
*/
//all is important <=!!!
let myData = [1, 1, 1, 2, 3, "A"];
// let myUniqueData = new Set([1, 1, 1, 2, 3]); //it will store one 1 only because it stores uniques date only
let myUniqueData = new Set().add(1).add(1).add(1).add(2).add(3);
myUniqueData.add(1);

console.log(myUniqueData);
console.log(myUniqueData.size); //size like length in array
console.log(myUniqueData[0]); //can't be accessed by 0, will return undefined
myUniqueData.delete(2); //returns false if not found
//there is clear also deletes all elements
//has elements also
console.log(myUniqueData);
console.log(myUniqueData.size);

//
//
//
/*
  - Set vs WeakSet
  "
    The WeakSet is weak,
    meaning references to objects in a WeakSet are held weakly.
    If no other references to an object stored in the WeakSet exist,
    those objects can be garbage collected.
  "
  --
  Set     => Can Store Any Data Values
  WeakSet => Collection Of Objects Only
  --
  Set     => Have Size Property
  WeakSet => Does Not Have Size Property
  --
  Set     => Have Keys, Values, Entries
  WeakSet => Does Not Have clear, Keys, Values And Entries
  --
  Set     => Can Use forEach
  WeakSet => Cannot Use forEach

  Usage: Store objects and removes them once they become inaccessible
*/
// Type Of Data
// let mySet = new Set([1, 1, 1, 2, 3, "A", "A"]);
// console.log(mySet);
// // Size
// console.log(`Size Of Elements Inside Set Is: ${mySet.size}`);
// // Values + Keys [Alias For Values]
// let iterator = mySet.keys();
// console.log(iterator.next().value); //next gives you the next element
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next());
// // forEach
// mySet.forEach((el) => console.log(el));
// console.log("#".repeat(20));

// Type Of Data
let myws = new WeakSet([{ a: 1, b: 2 }]); //should be written like this<=!!!
console.log(myws);

//
//
//
/*
  - Map Data Type
  Syntax: new Map(Iterable With Key/Value)
  -- Map vs Object
  --
  ------ Map => Does Not Contain Key By Default
  ------ Object => Has Default Keys
  --
  ------ Map => Key Can Be Anything [Function, Object, Any Primitive Data Types]
  ------ Object => String Or Symbol
  --
  ------ Map => Ordered By Insertion
  ------ Object => Not 100% Till Now, means not in order of insertion
  --
  ------ Map => Get Items By Size
  ------ Object => Need To Do Manually
  --
  ------ Map => Can Be Directly Iterated
  ------ Object => Not Directly And Need To Use Object.keys() And So On
  --
  ------ Map => Better Performance When Add Or Remove Data //<=!!!
  ------ Object => Low Performance When Comparing To Map
*/

let myObject = {};
let myEmptyObject = Object.create(null);
let myMap = new Map();

console.log(myObject);
console.log(myEmptyObject);
console.log(myMap);

let myNewObject = {
  10: "Number",
  10: "String",
}; //can't use "10" and 10

console.log(myNewObject[10]);

let myNewMap = new Map();
myNewMap.set(10, "Number");
myNewMap.set("10", "String");
myNewMap.set(true, "Boolean");
myNewMap.set({ a: 1, b: 2 }, "Object");
myNewMap.set(function doSomething() {}, "Function");

console.log(myNewMap.get(10));
console.log(myNewMap.get("10"));

console.log("####");

console.log(myNewObject);
console.log(myNewMap);

//
//
//
/*
  - Map Data Type
  Methods
  --- set
  --- get
  --- delete
  --- clear
  --- has

  Properties
  --- size
*/
let myMap2 = new Map([["key0", "value0"]]);

myMap2.set("key1", "value1");
myMap2.set("key2", "value2");

console.log(myMap2.delete("key1")); //will make the output of it undefined
// console.log(myMap2.clear());//clear all data, if no elements there will generate undefined
console.log(myMap2.has("key1"));

console.log(myMap2);
console.log(myMap2.get("key1"));
console.log(myMap2.size);

//
//
//
/*
  - Map vs WeakMap
  "
    WeakMap Allows Garbage Collector To Do Its Task But Not Map.
  "
  --
  Map     => Key Can Be Anything
  WeakMap => Key Can Be Object Only
  --
*/
//use WeakMap for data that needs to be deleted or hidden after specific process<=!!!
// let mapUser = { theName: "Elzero" };
// let myMap = new Map();
// myMap.set(mapUser, "Object Value");
// mapUser = null; // Override The Reference
// console.log(myMap);
// console.log("#".repeat(20));
// let wMapUser = { theName: "Elzero" };
// let myWeakMap = new WeakMap();
// myWeakMap.set(wMapUser, "Object Value");
// wMapUser = null; // Override The Reference
// console.log(myWeakMap);

//important know where to use them, they are all important and useful<=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

//
//
//
/*
  Array Methods
  - Array.from(Iterable, MapFunc, This)
  --- Variable
  --- String Numbers
  --- Set
  --- Using The Map Function
  --- Arrow Function
  --- Shorten The Method + Use arguments
*/
//all is important<=!!!
//Array.from works with every another elements, not only like split and so on works for strings<=!!!
console.log(Array.from(1234)); //works with string, this returns nothing
console.log(Array.from("12345")); //returns array of these numbers in as string
console.log(
  Array.from("12345", (number) => {
    return +number + +number; //returns this as function
  }),
);

let myArray = [1, 1, 1, 2, 3];
let SetTest = new Set(myArray); //returns unique numbers<=!!!
console.log(SetTest); //returns set of iterables
console.log(Array.from(SetTest)); //retruns array

console.log([...new Set(myArray)]); //easy way with ... to split the array

// function af() {
//   return Array.from(arguments);//you can use arguments with this way<=!!!!!
// }
// console.log(af("Osama", "Ahmed", "sayed", 1, 2, 3));

//
//
//
/*
  Array Methods
  - Array.copyWithin(Target, Start => Optional, End => Optional)
  "Copy Part Of An Array To Another Location in The Same Array"
  -- Any Negative Value Will Count From The End
  -- Target
  ---- Index To Copy Part To
  ---- If At Or Greater Than Array Length Nothing Will Be Copied
  -- Start
  ---- Index To Start Copying From
  ---- If Ommited = Start From Index 0
  -- End
  ---- Index To End Copying From
  ---- Not Including End
  ---- If Ommited = Reach The End
*/
//all is important<=!!!
let myArray2 = [10, 20, 30, 40, 50, "A", "B"];
console.log(myArray2);

// console.log(myArray2.copyWithin(3)); //moves the frist 3 elements after index 3 (40) and
//remove the rest of elements
//because of not writing start or end they are at there default values
//note it changes the original array<=!!!
// console.log(myArray2.copyWithin(myArray2.indexOf(50), myArray2.length - 1));//you can replace with -1
// -1 because it is the last element<=!!!
// console.log(myArray2.copyWithin(myArray2.indexOf(20),-2));
console.log(myArray2.copyWithin(myArray2.indexOf(20), -2, -1)); //-1 here not -2<=!!! to get this specific element

//
//
//
/*
  Array Methods
  - Array.some(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
  Using
  - Check if Element Exists In Array
  - Check If Number In Range
*/
let nums1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let myNumber = 10;

console.log(
  nums1.some((n) => {
    //loops until the number is found
    return n > 5;
  }),
);
console.log(
  nums1.some(function (n) {
    //loops until the number is found
    console.log(this);
    return n > this; //this refers to MyNumber<=!!!
  }, myNumber),
);

// function checkValues(arr, val) {
//   return arr.some(function (e) {
//     return e === val;
//   });
// }
// console.log(checkValues(nums, 20));
// console.log(checkValues(nums, 5));
// let range = {
//   min: 10,
//   max: 20,
// };
// let checkNumberInRange = nums.some(function (e) {
//   // console.log(this.min);
//   // console.log(this.max);
//   return e >= this.min && e <= this.max;
// }, range);
// console.log(checkNumberInRange);

//
//
//
/*
  Array Methods
  - Array.every(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
*/
//every like and , some like or
const locations = {
  20: "Place 1",
  30: "Place 2",
  50: "Place 3",
  40: "Place 4",
};
let mainLocation = 15;

let locationsArray = Object.keys(locations); //To get key location <=!!!
console.log(locationsArray);

let locationsArrayNumber = locationsArray.map((n) => +n); //not when one element don't add ; at the end
console.log(locationsArrayNumber);

console.log(
  locationsArrayNumber.every(function (n) {
    return n > this;
  }, mainLocation),
);
//note that mainLocation to be accessed inside the functions
//can't be in arrow function, must be in usual function(n)()<=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!1

//
//
//
/*
  Spread Operator => ...Iterable
  "Allow Iterable To Expand In Place"
*/
// Spread With String => Expand String
console.log("Osama");
console.log(..."Osama"); //gives O s a m a
console.log([..."Osama"]); //put them in array

//Concenate Arrays
let myArray1 = [1, 2, 3];
let myArray3 = [4, 5, 6];

let allArrays = [...myArray1, ...myArray3]; //easy way to concate both arrays<=!!!
console.log(allArrays);

//copy array
let CopyArray = [...allArrays];
console.log(CopyArray);

//push inside array
let allFriends = ["Osama", "Ahmed"];
let thisYearFriends = ["Ali"];

allFriends.push(...thisYearFriends);
console.log(allFriends);

//use with math object
let myNums1 = [10, 20, -100, 100, 1000, 500];
console.log(Math.max(...myNums1)); //it doesn't accept array it accept spread operators
//[10,20] false, 10,20 true

let obj1 = {
  a: 1,
  b: 2,
};
let obj2 = {
  c: 3,
  d: 4,
};
console.log({ ...obj1, ...obj2, e: 5 });

//
//
//
/*
  Map And Set + What You Learn => Challenge
  Requirements
  - You Cant Use Numbers Or True Or False
  - Don't Use Array Indexes
  - You Cant Use Loop
  - You Cant Use Any Higher Order Function
  - Only One Line Solution Inside Console
  - If You Use Length => Then Only Time Only
  Hints
  - You Can Use * Operator Only In Calculation
  - Set
  - Spread Operator
  - Math Object Methods
*/

let n1 = [10, 30, 10, 20];
let n2 = [30, 20, 10];

// console.log(
//   n1.reduce((ac, c) => ac + c) *
//     Math.max(
//       ...Math.max(...n2)
//         .toString()
//         .split("")
//         .map((n) => +n),
//     ),
// ); // 210
// split and these are higher order function<=!!!!

console.log(Math.max(...n2) * [...n2, ...n1].length); //<=!!!!!!!!!!!!!!!!!!!!!!!

//
//
//
//
/*
  Regular Expression
  - Email
  - IP
  - Phone
  - URL
*/
//all is important<=!!!!!!!!!!!!
// let str1 = "10 20 100 1000 5000";
// let str2 = "Os1 Os12 Os123 Os123Os Os12312Os123";
// let invalidEmail = "Osama@@@gmail....com";
// let validEmail = "o@nn.sa";
// let ip = "192.168.2.1"; // IPv4
// let url = "elzero.org";
// let url = "elzero.org/";
// let url = "http://elzero.org/";
// let url = "http://www.elzero.org/";
// let url = "https://.elzero.org/";
// let url = "https://www.elzero.org/";
// let url = "https://www.elzero.org/?facebookid=asdasdasd";

//
//
//
/*
  Regular Expression

  Syntax
  /pattern/modifier(s);
  new RegExp("pattern", "modifier(s)")

  Modifiers => Flags
  i => case-insensitive
  g => global
  m => Multilines

  Search Methods
  - match(Pattern)

  Match
  -- Matches A String Against a Regular Expression Pattern
  -- Returns An Array With The Matches
  -- Returns null If No Match Is Found.
*/
let myString1 = "Hello Elzero Web School I Love elzero";

let regex = /elzero/gi; //this called pattern
//g gives all results
//m searchs in all lines
console.log(myString1.match(regex));

//
//
//
/*
  Regular Expression

  Ranges

  - Part 1
  (X|Y) => X Or Y
  [0-9] => 0 To 9
  [^0-9] => Any Character Not 0 To 9
  Practice

  - Part 2
  [a-z]
  [^a-z]
  [A-Z]
  [^A-Z]
  [abc]
  [^abc]

*/
// let tld = "Com Net Org Info Code Io";
// let tldRe = /(info|org|io)/gi;
// console.log(tld.match(tldRe));

// let nums = "12345678910";
// let numsRe = /[0-2]/g;
// console.log(nums.match(numsRe));

let notNums = "12345678910";
let notNsRe = /[^0-2]/g; // ^ this refers to not between
console.log(notNums.match(notNsRe));

let specialNums = "1!2@3#4$5%678910";
let specialNumsRe = /[^0-9]/g;
console.log(specialNums.match(specialNumsRe));

let practice = "Os1 Os1Os Os2 Os8 Os8Os";
let practiceRegex = /Os[5-9]Os/g;
console.log(practice.match(practiceRegex));

//
//
//
/*
  Regular Expression

  Ranges

  - Part 1
  (X|Y) => X Or Y
  [0-9] => 0 To 9
  [^0-9] => Any Character Not 0 To 9
  Practice

  - Part 2
  [a-z]
  [^a-z]
  [A-Z]
  [^A-Z]
  [abc]
  [^abc]

*/
// let myString = "AaBbcdefG123!234%^&*";
// let atozSmall = /[a-z]/g;
// let NotAtozSmall = /[^a-z]/g;
// let atozCapital = /[A-Z]/g;
// let NotAtozCapital = /[^A-Z]/g;
// let aAndcAnde = /[ace]/g;
// let NotaAndcAnde = /[^ace]/g;
// let lettersCapsAndSmall = /[a-zA-Z]/g;
// let numsAndSpecials = /[^a-zA-Z]/g;
// let specials = /[^a-zA-Z0-9]/g;//returns a special characters<=!!! if you add ^ after a-z will not return it
// console.log(myString.match(atozSmall));
// console.log(myString.match(NotAtozSmall));
// console.log(myString.match(atozCapital));
// console.log(myString.match(NotAtozCapital));
// console.log(myString.match(aAndcAnde));
// console.log(myString.match(NotaAndcAnde));
// console.log(myString.match(lettersCapsAndSmall));
// console.log(myString.match(numsAndSpecials));
// console.log(myString.match(specials));

//
//
//
/*
  Regular Expression
  Character Classes
  . => matches any character, except newline or other line terminators.
  \w => matches word characters. [a-z, A-Z, 0-9 And Underscore]
  \W => matches Non word characters
  \d => matches digits from 0 to 9.
  \D => matches non-digit characters.
  \s => matches whitespace character.
  \S => matches non whitespace character.
*/
// let email = "O@@@g...com O@g.com O@g.net A@Y.com O-g.com o@s.org 1@1.com";
// let dot = /./g;
// let word = /\w/g;
// let valid = /\w@\w.(com|net)/g;
// console.log(email.match(dot));
// console.log(email.match(word));
// console.log(email.match(valid));

//
//
//
/*
  Regular Expression
  Character Classes
  \b => matches at the beginning or end of a word.
  \B => matches NOT at the beginning/end of a word.

  Test Method
  pattern.test(input)
*/
// let names = "Sayed 1Spam 2Spam 3Spam Spam4 Spam5 Osama Ahmed Aspamo";
// let re = /(\bspam|spam\b)/gi;//<=!!!!
// console.log(names.match(re));
// console.log(re.test(names));
// console.log(/(\bspam|spam\b)/gi.test("Osama"));
// console.log(/(\bspam|spam\b)/gi.test("1Spam"));
// console.log(/(\bspam|spam\b)/gi.test("Spam1"));

//
//
//
/*
  Regular Expression

  Quantifiers
  n+    => One Or More
  n*    => zero or more
  n?    => zero or one
*/
// let mails = "o@nn.sa osama@gmail.com elzero@gmail.net osama@mail.ru"; // All Emails
// // let mailsRe = /\w+@\w+.(com|net)/ig;
// let mailsRe = /\w+@\w+.\w+/ig;
// console.log(mails.match(mailsRe));
// let nums = "0110 10 150 05120 0560 350 00"; // 0 Numbers Or No 0
// let numsRe = /0\d*0/ig;
// console.log(nums.match(numsRe));
// let urls = "https://google.com http://www.website.net web.com"; // http + https
// let urlsRe = /(https?:\/\/)?(www.)?\w+.\w+/ig;
// console.log(urls.match(urlsRe));

//
//
//
/*
  Regular Expression

  Quantifiers
  n{x}   => Number of
  n{x,y} => Range
  n{x,}  => At Least x
*/
// let serials = "S100S S3000S S50000S S950000S";
// console.log(serials.match(/s\d{3}s/gi)); // S[Three Number]S
// console.log(serials.match(/s\d{4,5}s/gi)); // S[Four Or Five Number]S
// console.log(serials.match(/s\d{4,}s/gi)); // S[At Least Four]S

//
//
//
/*
  Regular Expression

  Quantifiers
  $  => End With Something
  ^  => Start With Something
  ?= => Followed By Something
  ?! => Not Followed By Something
*/
// let myString = "We Love Programming";
// let names = "1OsamaZ 2AhmedZ 3Mohammed 4MoustafaZ 5GamalZ";
// console.log(/ing$/ig.test(myString));
// console.log(/^we/ig.test(myString));
// console.log(/lz$/ig.test(names));
// console.log(/^\d/ig.test(names));
// console.log(names.match(/\d\w{5}(?=Z)/ig));
// console.log(names.match(/\d\w{8}(?!Z)/ig));

//
//
//
/*
  Regular Expression

  - replace
  - replaceAll
*/
// let txt = "We Love Programming And @ Because @ Is Amazing";
// console.log(txt.replace("@", "JavaScript"));
// console.log(txt.replaceAll("@", "JavaScript"));
// let re = /@/ig;
// console.log(txt.replaceAll(re, "JavaScript"));
// console.log(txt.replaceAll(/@/ig, "JavaScript"));

//
//
//
/*
  Regular Expression
  - Input Form Validation Practice
*/
//important<=!!!!!
// document.getElementById("register").onsubmit = function () {
//   let phoneInput = document.getElementById("phone").value;
//   let phoneRe = /\(\d{4}\)\s\d{3}-\d{4}/; // (1234) 567-8910
//   let validationResult = phoneRe.test(phoneInput);
//   if (validationResult === false) {
//     return false;
//   }
//   return true;
// };

//
//
//
//websites to test  on
/*
Regexr
RegExTester
RegEx101
*/

//
//
//
/*
  Regular Expression
  - Challenge
*/

let url1 = "elzero.org";
let url2 = "http://elzero.org";
let url3 = "https://elzero.org";
let url4 = "https://www.elzero.org";
let url5 = "https://www.elzero.org:8080/articles.php?id=100&cat=topics";

let re = /(https?:\/\/)?(www\.)?elzero\.org.*/gi; // it is ? whic means found or not<=!!!!!!!!!!
console.log(url1.match(re));
console.log(url2.match(re));
console.log(url3.match(re));
console.log(url4.match(re));
console.log(url5.match(re));

//
//
//
//
//OOP Introduction

//
//
//
/*
  Constructor Function
*/
// function User(id, username, salary) {
//   this.i = id;
//   this.u = username;
//   this.s = salary + 1000;
// } //<=!!!
function Sum(num) {
  this.n = num;
  //become constructor function when adding this<=!!!!
}
let s = new Sum(1);
// let userOne = new User(100, "Elzero", 5000);
// let userTwo = new User(101, "Hassan", 6000);
// let userThree = new User(102, "Sayed", 7000);
// console.log(userOne.i);
// console.log(userOne.u);
// console.log(userOne.s);
// console.log(userTwo.i);
// console.log(userTwo.u);
// console.log(userTwo.s);
// console.log(userThree.i);
// console.log(userThree.u);
console.log(s.n);
// const userOne = {
//   id: 100,
//   username: "Elzero",
//   salary: 5000,
// };
// const userTwo = {
//   id: 101,
//   username: "Hassan",
//   salary: 6000,
// };
// const userThree = {
//   id: 102,
//   username: "Sayed",
//   salary: 7000,
// };

//
//
//
/*
  Constructor Function
  - New Syntax
*/
// class User {
//   constructor(id, username, salary) {
//     this.i = id;
//     this.u = username;
//     this.s = salary + 1000;
//   }
// }
// let userOne2 = new User(100, "Elzero", 5000);
// console.log(userOne2.i);
// console.log(userOne2.u);
// console.log(userOne2.s);
// console.log(userOne2 instanceof User);//<=!!!
// console.log(userOne2.constructor === User);//gives true<=!!!!!!!!!!!!

//
//
//
/*
  Constructor Function
  - Deal With Properties And Methods
*/
// class User {
//   constructor(id, username, salary) {
//     // Properties
//     this.i = id;
//     this.u = username || "Unknown";
//     this.s = salary < 6000 ? salary + 500 : salary;
//     this.msg = function () {
//       return `Hello ${this.u} Your Salary Is ${this.s}`;
//     };
//   }
//   // Methods
//   writeMsg() {
//     return `Hello ${this.u} Your Salary Is ${this.s}`;
//   }
// }
// let userOne = new User(100, "Elzero", 5000);
// //note that the msg word is not printed until calling it, it just has been declared<=!!!!!!!!!!!!!!!!!!!!!
// let userTwo = new User(101, "", 6000);
// console.log(userOne.u);
// console.log(userOne.s);
// console.log(userOne.msg());
// console.log(userOne.writeMsg());
// console.log(userTwo.u);
// console.log(userTwo.s);
// console.log(userTwo.msg); // Native Code
// console.log(userTwo.writeMsg); // Native Code

//
//
//
/*
  Constructor Function
  - Update Properties
  - Built In Constructors
*/
class User {
  constructor(id, username, salary) {
    this.i = id;
    this.u = username;
    this.s = salary;
  }
  updateName(newName) {
    this.u = newName;
  }
}

let userOne = new User(100, "Elzero", 5000);

console.log(userOne.u);
userOne.updateName("Osama");
console.log(userOne.u);

let strOne = "Elzero";
let strTwo = new String("Elzero");

console.log(typeof strOne);
console.log(typeof strTwo); //this is object<=!!!!!!!!!!!!

console.log(strOne instanceof String); //false<=!!!!!!!!!!!!!
console.log(strTwo instanceof String); //true

console.log(strOne.constructor === String); //true<=!!!!!!
console.log(strTwo.constructor === String); //true
//strOne.constructor refers to the string object

//
//
//
/*
  Class
  - Static Properties And Methods
*/
// class User2 {
//   // Static Property
//   static count = 0;
//   constructor(id, username, salary) {
//     this.i = id;
//     this.u = username;
//     this.s = salary;
//     User2.count++;//static also<=!!!!!!!!!!!!!!!!!!
//   }
//   // Static Methods
//    static sayHello() {
//     return `Hello From Class`;
//   }
//   static countMembers() {
//     return `${this.count} Members Created`;
//   }
// }
// let userTwo = new User2(101, "Ahmed", 5000);
// let userThree = new User2(102, "Sayed", 5000);
// console.log(userTwo.u);
// console.log(userTwo.u);
// console.log(userTwo.count);
// console.log(User2.count);
// console.log(User2.sayHello());
// console.log(User2.countMembers());

//
//
//
/*
  Class
  - Inheritance
*/
//// Parent Class
// class User {
//   constructor(id, username) {
//     this.i = id;
//     this.u = username;
//   }
//   sayHello() {
//     return `Hello ${this.u}`;
//   }
// }
// // Derived Class
// class Admin extends User {
//   constructor(id, username, permissions) {
//     super(id, username);
//     this.p = permissions;
//   }
// }
// class Superman extends Admin {
//   constructor(id, username, permissions, ability) {
//     super(id, username, permissions);
//     this.a = ability;
//   }
// }
// let userOne = new User(100, "Elzero");
// let adminOne = new Admin(110, "Mahmoud", 1);
// console.log(userOne.u);
// console.log(userOne.sayHello());
// console.log("####");
// console.log(adminOne.i);
// console.log(adminOne.u);
// console.log(adminOne.p);
// console.log(adminOne.sayHello());
//extends keyword<=!!!!!!!!!

//
//
//
/*
  Encapsulation
  - Class Fields Are Public By Default
  - Guards The Data Against Illegal Access.
  - Helps To Achieve The Target Without Revealing Its Complex Details.
  - Will Reduce Human Errors.
  - Make The App More Flexible And Manageable.
  - Simplifies The App.
*/
// class User {
//   // Private Property
//   #e;//<=!!!!!!
//   constructor(id, username, eSalary) {
//     this.i = id;
//     this.u = username;
//     this.#e = eSalary;
//   }
//   getSalary() {
//     return parseInt(this.#e);
//   }
// }
// let userOne = new User(100, "Elzero", "5000 Gneh");
// console.log(userOne.u);
// console.log(userOne.getSalary() * 0.3);

//
//
//
/*
  Prototype
  - Introduction
  - Prototypes are the mechanism by which JavaScript objects
    inherit features from one another.
*/
class User3 {
  constructor(id, username) {
    this.i = id;
    this.u = username;
  }
  sayHello() {
    return `Hello ${this.u}`;
  }
}
let userOne3 = new User(100, "Elzero");
console.log(userOne3.u);
console.log(User3.prototype); //all class data=!!!!

//
//
//
/*
  Prototype
  - Add To Prototype Chain
  - Extend Built In Constructors Features
*/
// class User {
//   constructor(id, username) {
//     this.i = id;
//     this.u = username;
//   }
//   sayHello() {
//     return `Hello ${this.u}`;
//   }
// }
// let userOne = new User(100, "Elzero");
// console.log(userOne.u);
// console.log(User.prototype);
// console.log(userOne);

// User.prototype.sayWelcome = function () {
//   return `Welcome ${this.u}`;
// };
// Object.prototype.love = "Elzero Web School";

// String.prototype.addDotBeforeAndAfter = function (val) {
//   return `.${this}.`;
// };
// //important<=!!!!!
// let myString = "Elzero";

//
//
//
/*
  Object Meta Data And Descriptor
  - writable
  - enumerable
  - configurable [Cannot Delete Or Reconfigure]
*/
// const myObject = {
//   a: 1,
//   b: 2,
// };
// Object.defineProperty(myObject, "c", {
//   writable: false,
//   enumerable: true,
//   configurable: false,
//   value: 3,
// });//important<=!!!!!!!!
// // Object.defineProperty(myObject, "c", {
// //   writable: false,
// //   enumerable: true,
// //   configurable: true, <= Cannot redefine property
// //   value: 3,
// // });
// myObject.c = 100;
// console.log(delete myObject.c);

// for (let prop in myObject) {
//   console.log(prop, myObject[prop]);
// }
// console.log(myObject);

//
//
//
/*
  Object Meta Data And Descriptor
  - Define Multiple Properties
  - Check Descriptors
*/
// const myObject = {
//   a: 1,
//   b: 2,
// };
// Object.defineProperties(myObject, {
//   c: {
//     configurable: true,
//     value: 3,
//   },
//   d: {
//     configurable: true,
//     value: 4,
//   },
//   e: {
//     configurable: true,
//     value: 5,
//   },
// });
// console.log(myObject);
// console.log(Object.getOwnPropertyDescriptor(myObject, "d"));
// console.log(Object.getOwnPropertyDescriptors(myObject));

//
//
//
//
/*
  Date And Time
  - Date Constructor

  Static Methods
  - Date.now()

  - To Track Time You Need Starting Point
  - Epoch Time Or Unix Time In Computer Science Is The Number of Seconds Since January 1, 1970.
  - Why 1970 [829 Days To 136 Years]

  Search For
  - Year 2038 Problem in Computer Science.
*/

let dateNow = new Date(); //<=!!! gives you the current date

console.log(dateNow);

console.log(Date.now()); //count of milliseconds from 1970<=!!!

// let seconds = Date.now() / 1000; // Number Of Seconds
// console.log(`Seconds ${seconds}`);
// let minutes = seconds / 60; // Number Of Minutes
// console.log(`Minutes ${minutes}`);
// let hours = minutes / 60; // Number Of Hours
// console.log(`Hours ${hours}`);
// let days = hours / 24; // Number Of Days
// console.log(`Days ${days}`);
// let years = days / 365; // Number Of Years
// console.log(`Years ${years}`);

//
//
//
let dateNow2 = new Date();
let birthday = new Date("Nov 11, 2005"); //you can add you date<=!!!!
let dateDiff = dateNow2 - birthday;

console.log(dateDiff / 1000 / 60 / 60 / 24 / 365); // to convert to date
console.log(dateNow2.getTime()); //milliseconds
console.log(dateNow2.getDate()); //day of month
console.log(dateNow2.getFullYear());
console.log(dateNow2.getMonth() + 1); //note you should add 1 because it starts from index 0
console.log(dateNow2.getDay() + 1);
console.log(dateNow2.getHours());
console.log(dateNow2.getMinutes());

//
//
//
/*
  Date And Time
  - setTime(Milliseconds)
  - setDate() => Day Of The Month [Negative And Positive]
  - setFullYear(year, month => Optional [0-11], day => Optional [1-31])
  - setMonth(Month [0-11], Day => Optional [1-31]) [Negative And Positive]
  - setHours(Hours [0-23], Minutes => Optional [0-59], Seconds => Optional [0-59], MS => Optional [0-999])
  - setMinutes(Minutes [0-59], Seconds => Optional [0-59], MS => Optional [0-999])
  - setSeconds(Seconds => [0-59], MS => Optional [0-999])
*/
let dateNow3 = new Date();

console.log(dateNow3);
console.log("#".repeat(66));
// dateNow3.setTime(0);
// console.log(dateNow3);
dateNow3.setDate(50); //note it adding from the frist of the month<=!!!!
console.log(dateNow3);

// // dateNow.setFullYear(2020, 13);
// // console.log(dateNow);
// dateNow.setMonth(15);
// console.log(dateNow);

//
//
//
/*
  Date And Time

  new Date(timestamp)
  new Date(Date String)
  new Date(Numeric Values)

  Format
  - "0"
  - "Oct 25 1982"
  - "10/25/1982"
  - "1982-10-25" => ISO International Standard
  - "1982 10"
  - "1982"
  - "82"
  - 1982, 9, 25, 2, 10, 0
  - 1982, 9, 25
  - "1982-10-25T06:10:00Z"

  Date.parse("String") // Read Date From A String
*/
//<=!!!
// console.log(Date.parse("Oct 25 1982"));//to return milliseconds
// let date1 = new Date(0);
// console.log(date1);
// let date2 = new Date(404344800000);
// console.log(date2);
// let date3 = new Date("10-25-1982");
// console.log(date3);
// let date4 = new Date("1982-10-25");
// console.log(date4);
// let date5 = new Date("1982-10");
// console.log(date5);
// let date6 = new Date("82");
// console.log(date6);
// let date7 = new Date(1982, 9, 25, 2, 10, 0);
// console.log(date7);
// let date8 = new Date(1982, 9, 25);
// console.log(date8);
// let date9 = new Date("1982-10-25T06:10:00Z");
// console.log(date9);

//
//
//
/*
  Date And Time
  - Track Operations Time

  Search
  - performance.now()
  - performance.mark()
*/
// Start Time
// let start = new Date();
// // Operation
// for (let i = 0; i < 100000; i++) {
//   // document.write(`<div>${i}</div>`);
//   let div = document.createElement("div");
//   div.appendChild(document.createTextNode(i));
//   document.body.appendChild(div);
// }
// // Time End
// let end = new Date();
// // Operation Duration
// let duration = end - start;
// console.log(duration);//see how much does it take<=!!!

//
//
//
/*
  Generators
  - Generator Function Run Its Code When Required.<=!!!
  - Generator Function Return Special Object [Generator Object]
  - Generators Are Iterable
*/
function* generateNumbers() {
  yield 1;
  console.log("after yield 1");
  yield 2;
  yield 3;
  yield 4;
}

let generator = generateNumbers();

console.log(typeof generator); //object<=!!!!!!
console.log(generator);

console.log(generator.next()); //what after yield one didn't start
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());

for (let value of generateNumbers()) {
  console.log(value);
}
for (let value of generator) {
  console.log(value);
} //here it won't work becuase it is already taken<=!!!
// function* you can add yield with it

//
//
//
/*
  Generators
  - Delegate Generator
*/
function* generateNums() {
  yield 1;
  yield 2;
  yield 3;
}
function* generateLetters() {
  yield "A";
  yield "B";
  yield "C";
}
function* generateAll() {
  yield* generateNums(); //yield* to add all elements insides it
  //if * is not there it will give the name of function only
  yield* generateLetters();
  yield* [4, 5, 6]; //add * to print the elements inside the array
}

let generator2 = generateAll();

console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.return()); //stops the generator work and what comes next is undefined
console.log(generator2.next());

//
//
//
/*
  Generators
  - Generate Infinite Numbers
  - Use Return Inside Generators
*/
//note yield is better from ram usage, and length of elements, also pause and resume at any time
// and calls the function when needed, also note the loop inside it loops one time!<=!!!!!!!!!!!!!
// function* generateNumbers() {
//   // yield 1;
//   // yield 2;
//   // return "A";
//   // yield 3;
//   // yield 4;
//   let index = 0;

//   while (true) {
//     yield index++;
//   }
// }
// let generator = generateNumbers();
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

//
//
//
/*
  Modules
  - Import And Export
*/
//<script src="main.js" type="module"></script>
//note you have to add type= "module" frist <=!!!
// let a = 10;
// let arr = [1, 2, 3, 4];
// function saySomething() {
//   return `Something`;
// }
// export { a, arr, saySomething };//you can add export here or before declaring the variable<=!!!!
// //in the anthor js file
// import { a, arr, saySomething as s } from "./main.js";
// //you can change the name of it by this <=!!!
// console.log(a);
// console.log(arr);
// console.log(s());

//
//
//
/*
  Modules
  - Export Alias
  - Named Export
  - Default Export
  - Import All
*/
// let a23 = 10;
// let arr = [1, 2, 3, 4];
// function saySomething() {
//   return `Something`;
// }
// export { a23 as myNumber, arr, saySomething };
// export default function () {
//   //note in import don't put it inside {}, and can name it with what you want<=!!!!
//   return `Hello`;
// }
// //in file 2
// // import elzero, { myNumber, arr, saySomething as s } from "./main.js";
// // console.log(myNumber);
// // console.log(arr);
// // console.log(s());
// // console.log(elzero());
// import * as all from "./main.js";
// console.log(all);
// console.log(all.myNumber);
// console.log(all.arr);

//
//
//
//
/*
  What Is JSON ?
  - JavaScript Object Notation
  - Format For Sharing Data Between Server And Client
  - JSON Derived From JavaScript
  - Alternative To XML
  - File Extension Is .json

  Why JSON ?
  - Easy To Use And Read
  - Used By Most Programming Languages And Its Frameworks
  - You Can Convert JSON Object To JS Object And Vice Versa

  JSON vs XML
  ===================================================
  = Text Based Format      = Markup Language        =
  = Lightweight            = Heavier                =
  = Does Not Use Tags      = Using Tags             =
  = Shorter                = Not Short              =
  = Can Use Arrays         = Cannot Use Arrays      =
  = Not Support Comments   = Support Comments       =
  ===================================================
*/
/*
{
  "widget": {
    "debug": "on",
    "window": {
      "title": "Sample Konfabulator Widget",
      "name": "main_window",
      "width": 500,
      "height": 500
    },
    "image": {
      "src": "Images/Sun.png",
      "name": "sun1",
      "hOffset": 250,
      "vOffset": 250,
      "alignment": "center"
    },
    "text": {
      "data": "Click Here",
      "size": 36,
      "style": "bold",
      "name": "text1",
      "hOffset": 250,
      "vOffset": 100,
      "alignment": "center",
      "onMouseUp": "sun1.opacity = (sun1.opacity / 100) * 90;"
    }
  }
} */
/*
<widget>
  <debug>on</debug>
  <window title="Sample Konfabulator Widget">
    <name>main_window</name>
    <width>500</width>
    <height>500</height>
  </window>
  <image src="Images/Sun.png" name="sun1">
    <hOffset>250</hOffset>
    <vOffset>250</vOffset>
    <alignment>center</alignment>
  </image>
  <text data="Click Here" size="36" style="bold">
    <name>text1</name>
    <hOffset>250</hOffset>
    <vOffset>100</vOffset>
    <alignment>center</alignment>
    <onMouseUp>
      sun1.opacity = (sun1.opacity / 100) * 90;
    </onMouseUp>
  </text>
</widget>
*/

//
//
//
/*
  JSON Syntax
  - Data Added Inside Curly Braces {  }
  - Data Added With Key : Value
  - Key Should Be String Wrapped In Double Quotes
  - Data Separated By Comma
  - Square Brackets [] For Arrays
  - Curly Braces {} For Objects

  Available Data Types
  - String
  - Number
  - Object
  - Array
  - Boolean Values
  - null
*/
/*
{
  "string": "Elzero",
  "number": 100,
  "object": { "EG": "Giza", "KSA": "Riyadh" },
  "array": ["HTML", "CSS", "JS"],
  "boolean": true,
  "null": null
}
//there are many websites edit the json files online
//can compress the json file<=!!!
*/

//
//
//
/*
  JSON
  - API Overview
  - Tools To Test API
  - Preview Github API
*/
/*
Websites to visit for api learning
Github Main API
Github Repos API
MyJSON website to create api to test on
*/

//
//
//
/*
  JSON
  - JSON.parse => Convert Text Data To JS Object
  - JSON.stringify => Convert JS Object To JSON
*/
// Get From Server
// const myJsonObjectFromServer = '{"Username": "Osama", "Age": 39}';
// console.log(typeof myJsonObjectFromServer);
// console.log(myJsonObjectFromServer);
// // Convert To JS Object
// const myJsObject = JSON.parse(myJsonObjectFromServer);<=!!!
// console.log(typeof myJsObject);
// console.log(myJsObject);
// // Update Data
// myJsObject["Username"] = "Elzero";
// myJsObject["Age"] = 40;
// // Send To Server
// const myJsonObjectToServer = JSON.stringify(myJsObject);//<=!!!
// console.log(typeof myJsonObjectToServer);
// console.log(myJsonObjectToServer);

//
//
//
/*
  To Understand Ajax, Fetch, Promises

  Asynchronous vs Synchronous Programming
  - Meaning

  Synchronous
  - Operations Runs in Sequence
  - Each Operation Must Wait For The Previous One To Complete
  - Story From Real Life

  Asynchronous
  - Operations Runs In Parallel
  - This Means That An Operation Can Occur while Another One Is Still Being Processed
  - Story From Real Life

  - Facebook As Example
  - Simulation

  Search
  - JavaScript Is A Single-Threaded
  - Multi Threaded Languages
*/
//<=!!!
// Synchronous
// console.log("1");
// console.log("2");
// window.alert("Operation");
// console.log("3");
// Asynchronous
console.log("1");
console.log("2");
setTimeout(() => console.log("Operation"), 3000);
console.log("3");

//
//
//
/*
  To Understand Ajax, Fetch, Promises

  Call Stack || Stack Trace
  -- JavaScript Engine Uses A Call Stack To Manage Execution Contexts
  -- Mechanism To Make The Interpreter Track Your Calls
  -- When Function Called It Added To The Stack
  -- When Function Executed It Removed From The Stack
  -- After Function Is Finished Executing The Interpreter Continue From The Last Point
  -- Work Using LIFO Principle => Last In First Out
  -- Code Execution Is Synchronous.
  -- Call Stack Detect Web API Methods And Leave It To The Browser To Handle It

  Web API
  -- Methods Available From The Environment => Browser
*/
// setTimeout(() => {
//   console.log("Web API");
// }, 0);
// function one() {
//   console.log("One");
// }
// function two() {
//   one();
//   console.log("Two");
// }
// function three() {
//   two();
//   console.log("Three");
// }
// three();
// /*
// =================================
// console.log("One");
// =================================
// function one() {
//   console.log("One");
// }
// =================================
// function two() {
//   one();
//   console.log("Two");
// }
// =================================
// function three() {
//   two();
//   console.log("Three");
// }
// =================================
// */
// console.log("#####");
// console.log("One");
// console.log("Two");
// console.log("Three");
//note it is used for not freezing the browser like normal, and for events(keydown), call stack for browser
//performance <=!!!!!!!!!!!!!!!!!!!!

//
//
//
/*
  To Understand Ajax, Fetch, Promises

  Event Loop + Callback Queue

  Story
  - JavaScript Is A Single Threaded Language "All Operations Executed in Single Thread"
  - Call Stack Track All Calls
  - Every Function Is Done Its Poped Out
  - When You Call Asynchronous Function It Sent To Browser API
  - Asynchronous Function Like Settimeout Start Its Own Thread
  - Browser API Act As A Second Thread
  - API Finish Waiting And Send Back The Function For Processing
  - Browser API Add The Callback To Callback Queue
  - Event Loop Wait For Call Stack To Be Empty
  - Event Loop Get Callback From Callback Queue And Add It To Call Stack
  - Callback Queue Follow FIFO "First In First Out" Rule
*/
// console.log("One");
// setTimeout(() => {
//   console.log("Three");
// }, 0);
// setTimeout(() => {
//   console.log("Four");
// }, 0);
// console.log("Two");

// setTimeout(() => {
//   console.log(myVar);//note no errors<=!!!!!!!!!!!!
// }, 0);
// let myVar = 100;
// myVar += 100;

//
//
//
//
/*
  AJAX
  - Asynchronous JavaScript And XML
  - Approach To Use Many Technologies Together [HTML, CSS, Js, DOM]
  - It Use "XMLHttpRequest" Object To Interact With The Server
  - You Can Fetch Data Or Send Data Without Page Refresh
  - Examples
  --- Youtube Studio
  --- Google Drive
  --- Upload Article Photo
  --- Form Check Name

  Test new XMLHttpRequest();
  Request And Response
  Status Code
*/
let req = new XMLHttpRequest();
console.log(req); //<=!!!!!!!!!!!

//
//
//
/*
  Ajax
  - Ready State => Status Of The Request
  [0] Request Not Initialized
  [1] Server Connection Established
  [2] Request Received
  [3] Processing Request
  [4] Request Is Finished And Response Is Ready
  - Status
  [200] Response Is Successful
  [404] Not Found
*/
//<=!!!!!!!!!!!!!!!!
// let myRequest = new XMLHttpRequest();
// myRequest.open("GET", "https://api.github.com/users/elzerowebschool/repos");
// myRequest.send();
// console.log(myRequest);

// myRequest.onreadystatechange = function () {
//   // console.log(myRequest.readyState);
//   // console.log(myRequest.status);
//   if (this.readyState === 4 && this.status === 200) {
//     console.log(this.responseText); //test the case<=!!!!!!!!!!!!!!!!!!!
//   }
// };

//
//
//
/*
  Ajax
  Loop On Data

  Search
  - Cross Origin API [CORS]
  - API Authentication
*/
// let myRequest2 = new XMLHttpRequest();
// myRequest2.open("GET", "https://api.github.com/users/elzerowebschool/repos");
// myRequest2.send();
// myRequest2.onreadystatechange = function () {
//   if (this.readyState === 4 && this.status === 200) {
//     let jsData = JSON.parse(this.responseText); //the data as string converted to js<=!!!!
//     console.log(jsData);
//     for (let i = 0; i < jsData.length; i++) {
//       console.log(jsData[i].full_name);
//     }
//   }
// };

//
//
//
/*
  To Understand Ajax, Fetch, Promises

  Pyramid Of Doom || Callback Hell

  - What Is Callback
  - Callback Hell Example

  What Is Callback
  - A Function That Is Passed Into Another One As An Argument To Be Executed Later
  - Function To Handle Photos
  --- [1] Download Photo From URL
  --- [2] Resize Photo
  --- [3] Add Logo To The Photo
  --- [4] Show The Photo In Website
*/
/*
  To Understand Ajax, Fetch, Promises

  Pyramid Of Doom || Callback Hell

  - What Is Callback
  - Callback Hell Example

  What Is Callback
  - A Function That Is Passed Into Another One As An Argument To Be Executed Later
  - Function To Handle Photos
  --- [1] Download Photo From URL
  --- [2] Resize Photo
  --- [3] Add Logo To The Photo
  --- [4] Show The Photo In Website
*/
// function makeItRed(e) {
//   e.target.style.color = "red";
// }
// let p = document.querySelector(".test");
// p.addEventListener("click", makeItRed);

// function iamACallback() {
//   console.log("Iam A Callback Function");
// }
// setTimeout(iamACallback, 2000);
// setTimeout(() => {
//   console.log("Download Photo From URL");
//   setTimeout(() => {
//     console.log("Resize Photo");
//     setTimeout(() => {
//       console.log("Add Logo To The Photo");
//       setTimeout(() => {
//         console.log("Show The Photo In Website");
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);
// this what promise fixed <=!!!!!!!!!!1

//
//
//
/*
  Promise Intro And Syntax
  - Promise In JavaScript Is Like Promise In Real Life
  - Promise Is Something That Will Happen In The Future
  - Promise Avoid Callback Hell
  - Promise Is The Object That Represent The Status Of An Asynchronous Operation And Its Resulting Value

  - Promise Status
  --- Pending: Initial State
  --- Fulfilled: Completed Successfully
  --- Rejected: Failed

  Story
  - Once A Promise Has Been Called, It Will Start In A Pending State
  - The Created Promise Will Eventually End In A Resolved State Or In A Rejected State
  - Calling The Callback Functions (Passed To Then And Catch) Upon Finishing.

  - Then
  --- Takes 2 Optional Arguments [Callback For Success Or Failure]
*/

// const myPromise = new Promise((resolveFunction, rejectFunction) => {
//   let connect = false;
//   if (connect) {
//     resolveFunction("Connection Established");
//   } else {
//     rejectFunction(Error("Connection Failed"));
//   }
// }).then(
//   (resolveValue) => console.log(`Good ${resolveValue}`),
//   (rejectValue) => console.log(`Bad ${rejectValue}`)
// );//important<=!!!!!!!!!!!!!!!!!!1

const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let connect = true;
  if (connect) {
    resolveFunction("connection Esatblished"); //if sent <=!!!!!
  } else {
    rejectFunction(Error("conntection Failed"));
  }
});

console.log(myPromise);

let resovler = (resolveValue) => console.log(`Good ${resolveValue}`);
let rejecter = (rejectValue) => console.log(`Good ${rejectValue}`);

myPromise.then(resovler, rejecter); //receive the result in then, allows the upper function to work<=!!!!

myPromise.then(
  (resolveValue) => console.log(`Good ${resolveValue}`),
  (rejectValue) => console.log(`Bad ${rejectValue}`),
);

//
//
//
/*
  Promise Training

  We Will Go To The Meeting, Promise Me That We Will Find The 4 Employees
  .then(We Will Choose Two People)
  .then(We Will Test Them Then Get One Of Them)
  .catch(No One Came)

  Then    => Promise Is Successfull Use The Resolved Data
  Catch   => Promise Is Failed, Catch The Error
  Finally => Promise Successfull Or Failed Finally Do Something
*/
//note ajax for api and promise the tool to get these data

const myPromise2 = new Promise((resolveFunction, rejectFunction) => {
  let employees = ["emp1", "emp2", "emp3", "emp4"];
  if (employees.length === 4) {
    // resolveFunction("Employees are 4");//here you send what you want<=!!!!!!!!!!
    resolveFunction(employees);
  } else {
    rejectFunction(Error("Employees are not 4"));
  }
});

// myPromise2.then(
//   (resolveValue) => {
//     // employees2.length = 2;
//     resolveValue.length = 2;
//     console.log(resolveValue);
//   },
//   (rejectValue) => console.log(rejectValue),
// );

// myPromise2.then(
//   (resolveValue) => {
//     // employees2.length = 2;
//     resolveValue.length = 1;
//     console.log("The only employee left is " + resolveValue);
//   },
//   (rejectValue) => console.log(rejectValue),
// );

myPromise2
  .then(
    (resolveValue) => {
      // employees2.length = 2;
      resolveValue.length = 2;
      console.log(resolveValue); //without return here the next then will recieve undefined<=!!!!!!!!!!
      //so there should be a return<=!!!!!!!!!!!1
      return resolveValue;
    },
    (rejectValue) => console.log(rejectValue),
  )
  .then(
    (resolveValue) => {
      // employees2.length = 2;
      resolveValue.length = 1;
      console.log("The only employee left is " + resolveValue);
    },
    (rejectValue) => console.log(rejectValue),
  )
  .catch((error) => {
    console.log(Error(error));
  })
  .finally(() => console.log("Finished")); //note should be there a funtion <=!!!!!!!!!!!!!!

//
//
//
/*
  Promise And XHR
*/
////important <=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// const getData = (apiLink) => {
//   return new Promise((resolve, reject) => {
//     let myRequest = new XMLHttpRequest();
//     myRequest.onload = function () {
//       if (this.readyState === 4 && this.status === 200) {
//         resolve(JSON.parse(this.responseText));
//       } else {
//         reject(Error("No Data Found"));
//       }
//     };

//     myRequest.open("GET", apiLink);
//     myRequest.send();
//   });
// };
// getData("https://api.github.com/users/elzerowebschool/repos")
//   .then((result) => {
//     result.length = 10;
//     return result;
//   })
//   .then((result) => console.log(result[0].name))
//   .catch((rej) => console.log(rej));

//
//
//
/*
  Fetch API
  - Return A Representation Of the Entire HTTP Response
*/
//the modern way<=!!!!!!!!!!!!!!!
//resolve and reject is done

fetch("https://api.github.com/users/elzerowebschool/repos")
  .then((result) => {
    console.log(result);
    let myData = result.json(); //make it a usual promise that is done old way<=!!!!!!!!!!!!!!!!!!!1
    console.log(myData); //note the full changes myData by the second then<=!!!!!!!!!!1
    return myData;
  })
  .then((full) => {
    full.length = 10;
    console.log(full);
    return full;
  })
  .then((ten) => {
    console.log(ten[0].name);
  })
  .catch((er) => console.log(Error(er)));

// const getData = (apiLink) => {
//   return new Promise((resolve, reject) => {
//     let myRequest = new XMLHttpRequest();
//     myRequest.onload = function () {
//       if (this.readyState === 4 && this.status === 200) {
//         resolve(JSON.parse(this.responseText));
//       } else {
//         reject(Error("No Data Found"));
//       }
//     };

//     myRequest.open("GET", apiLink);
//     myRequest.send();
//   });
// };

// getData("https://api.github.com/users/elzerowebschool/repos")
//   .then((result) => {
//     result.length = 10;
//     return result;
//   })
//   .then((result) => console.log(result[0].name))
//   .catch((rej) => console.log(rej));

//
//
//
/*
  Promise
  - All
  - All Settled
  - Race
*/
const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});

const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Second Promise");
  }, 1000);
});

const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});
//Set Timeout here simulating the real promises, because they take time

//note if one promise is rejected, no array is sent<=!!!!!!!!!!!
// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValue) => console.log(`Rejected: ${rejectedValue}`)
// ); //<=!!!!!!!!!!!!!!!

// returns all data even if there a rejected promise<=!!!!!!!!!!!!!11
// Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValue) => console.log(`Rejected: ${rejectedValue}`)
// ); //<=!!!!!!!!!!!!!!!

// the frist works frist and be returned even if there is a rejected promise<=!!!!!!!!!!1
Promise.race([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValue) => console.log(`Rejected: ${rejectedValue}`),
); //<=!!!!!!!!!!!!!!!

//
//
//
/*
  Async
  - Async Before Function Mean This Function Return A Promise
  - Async And Await Help In Creating Asynchronous Promise Behavior With Cleaner Style<=!!!
*/
function getData2() {
  return new Promise((res, rej) => {
    if (false) {
      res("Promise works");
    } else {
      rej(Error("Promise failed"));
    }
  });
}

getData2().then(
  //dont't forget the ()<=!!!!!!!!!!11
  (resolveValue) => console.log(resolveValue),
  (rejectValue) => console.log(rejectValue),
);

//<=!!!!!!!!!!!!!!!!!!1
function getData3() {
  if (true) {
    return Promise.resolve("Promise works");
  } else {
    return Promise.reject("Promise failed");
  }
}

getData3().then(
  //dont't forget the ()<=!!!!!!!!!!11
  (resolveValue) => console.log(resolveValue),
  (rejectValue) => console.log(rejectValue),
);

//most modern way<=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
async function getData4() {
  if (true) {
    return "Promise works";
  } else {
    throw new Error("Promise failed"); //throw means that this and error<=!!!!!!
  }
}

getData4().then(
  //dont't forget the ()<=!!!!!!!!!!
  (resolveValue) => console.log(resolveValue),
  (rejectValue) => console.log(rejectValue),
);

console.log(getData4()); //returns a promsise also becuase of async<=!!!!!!!!!!

/*
  Await
  - Await Works Only Inside Asnyc Functions
  - Await Make JavaScript Wait For The Promise Result
  - Await Is More Elegant Syntax Of Getting Promise Result
*/

const myPromise3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("Iam The Good Promise");
    reject(Error("Iam The Bad Promise"));
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  // myPromise.then((resolvedValue) => console.log(resolvedValue));
  // console.log(await myPromise);
  console.log(await myPromise3.catch((err) => err));
  //await works with async, no async will cause error<=!!!!!
  //means wait for this, then print what next <=!!!!!!!!!!!!!!!!!
  console.log("After Promise");
}

readData();

//
//
//
/*
  Async & Await With Try, Catch, Finally
*/

const myPromise4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Iam The Good Promise");
  }, 3000);
});

// async function readData() {
//   console.log("Before Promise");
//   try {
//     console.log(await myPromise);
//   } catch (reason) {
//     console.log(`Reason: ${reason}`);
//   } finally {
//     console.log("After Promise");
//   }
// }<=!!!!!!!!!!!!!!!!!!!

// readData();

// "https://api.github.com/users/elzerowebschool/repos"

async function fetchData() {
  console.log("Before Fetch");
  try {
    let myData = await fetch(
      "https://api.github.com/users/elzerowebschool/repos",
    );
    console.log(await myData.json());
  } catch (reason) {
    console.log(`Reason: ${reason}`);
  } finally {
    console.log("After Fetch");
  }
} //<=!!!!!!!!!!!!!!
fetchData();

//
//
//
/*
  The End
  - Other Information => Practice + Tutorials
  - Problem Solving
  - Search In Lessons
  - Advanced Books
*/
//<=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
