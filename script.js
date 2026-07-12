/*
Variables and Data types
*/

/*

console.log("Hello World!!!");

var firstname = "John";
console.log(firstname);

var lastName = "Wick";
console.log(lastName);

var age = 28;
console.log(age);

var fullAge = true;
console.log(fullAge);

var job;
console.log(job);

job = "teacher";
console.log(job);

var disease = null;
console.log(disease);

var $3years = 3;
console.log($3years);

*/

/*
// Variable Mutation and Coercion

//Type coercion
var firstName = "John";
var age = 28;
console.log(firstName + " " + age);

var job, isMarried;
job = "Teacher";
isMarried = false;
console.log(
  (firstName =
    " is a " + age + " year old " + job + ". Is he married " + isMarried),
);

//Variable mutation
firstName = "John Wick";
age = "twenty eight";

alert(firstName + " " + age);

var lastName = prompt("What is his last name?");
console.log(firstName + " " + lastName);

console.log(firstName + " " + lastName);

*/

/*
//Basic Operators

var year, yearJohn, yearMark;
now = 2020;
ageJohn = 28;
ageMark = 33;

//Math operators
yearJohn = now - ageJohn;
yearMark = now - ageMark;
console.log(yearJohn);
console.log(yearMark);

var johnOlder = ageJohn > ageMark;
console.log(johnOlder);

console.log(typeof johnOlder);
*/

/*
//Operator precedence

var now = 2020;
var yearJohn = 1992;

var fullAge = 18;
var legalAge = now - yearJohn >= fullAge;
console.log(legalAge);

//Grouping
var ageJohn = now - yearJohn;
var ageMark = 35;
var average = (ageJohn + ageMark) / 2;
console.log(average);

//Multiple assignments
var x, y;
x = y = (3 + 5) * 4 - 6;
console.log(x, y);

//more operators
x *= 2;
console.log(x);
x += 10;
console.log(x);
x++;
console.log(x);
x--;
console.log(x);

*/

/*
//Coding challenge 1

// Mark{mass= 50kg height= 1.2m}
// John{mass= 70kg height= 1.6m}

//masses
var massMark = "50 + kg";
var massJohn = "70 + kg";
//heights
var heightMark = "1.2 + m";
var heightJohn = "1.2 + m";

//BMI's
var bmiMark = massMark / (heightMark * heightMark);
var bmiJohn = massJohn / (heightMark * heightJohn);

var markBigger = bmiMark > bmiJohn;
console.log("Is Mark's BMI higher than John's?" + "" + markBigger);

*/

//If / else statements
/*
var firstName = "John";
var maritalStatus = "single";

if (maritalStatus === "married") {
  console.log(firstName + " is married");
} else {
  console.log(firstName + " will hopefully marry");
}


var firstName = "John";
var age = 19;

if (age < 13) {
  console.log(firstName + " is a boy");
} else if (age >= 13 && age < 20) {
  console.log(firstName + " is a teenager");
} else if (age >= 20 && age < 30) {
  console.log(firstName + " is a young man");
} else {
  console.log(firstName + " is a man");
}
  */

/*
///The Ternary Operator and Switch Statements
var firstName = "John";
var age = 20;
age >= 18
  ? console.log(firstName + " drinks beer")
  : console.log(firstName + " drinks juice");

var drink = age >= 17 ? "beer" : "juice";
console.log(firstName + " drinks " + drink);
*/

//Switch statement

// var job = "master";
// var firstName = "John";
// switch (job) {
//   case "teacher":
//   case "instructor":
//   case "master":
//     console.log(firstName + " teaches kids how to code");
//     break;
//   case "driver":
//     console.log(firstName + " drives an uber in lisbon");
//     break;
//   case "designer":
//     console.log(firstName + " design's beautiful websites");
//     break;
//   default:
//     console.log(firstName + " does something else");
// }

// var firstName = "John";
// var age = 19;

// if (age < 13) {
//   console.log(firstName + " is a boy");
// } else if (age >= 13 && age < 20) {
//   console.log(firstName + " is a teenager");
// } else if (age >= 20 && age < 30) {
//   console.log(firstName + " is a young man");
// } else {
//   console.log(firstName + " is a man");
// }

// switch (true) {
//   case age < 13:
//     console.log(firstName + " is a boy");
//     break;
//   case age >= 13 && age < 20:
//     console.log(firstName + " is a teenager");
//     break;
//   default:
//     console.log(firstName + " is a man");
// }

// var teamJohn = 89 + 120 + 103;
// var teamMike = 119 + 94 + 123;
// var teamMary = 97 + 134 + 105;

// var averageJohn = teamJohn / 3;
// var averageMike = teamMike / 3;
// var averageMary = teamMary / 3;

// console.log(averageJohn, averageMike, averageMary);

// if (averageJohn > averageMike && averageJohn > averageMary) {
//   console.log("John's team " + averageJohn);
// } else if (averageMike > averageJohn && averageMike > averageMary) {
//   console.log("Mike's team " + averageMike);
// } else if (averageMary > averageJohn && averageMary > averageMike) {
//   console.log("Mary's team " + averageMary);
// } else {
//   console.log("DRAW");
// }

//*******************************  FUNCTIONS  *************************************** */

// function calculateAge(birthYear) {
//   return 2026 - birthYear;
// }
// var ageJohn = calculateAge(1990);
// var ageMike = calculateAge(1948);
// var ageJane = calculateAge(1969);
// console.log(ageJohn, ageMike, ageJane);

// function yearsUntilRetirement(year, firstName) {
//   var age = calculateAge(year);
//   var retirement = 65 - age;
//   // console.log(firstName + " retires in " + retirement + " years.");

//   if (retirement > 0) {
//     console.log(firstName + " retires in " + retirement + " years.");
//   } else {
//     console.log(firstName + " is already retired ");
//   }
// }

// yearsUntilRetirement(1990, "John");
// yearsUntilRetirement(1948, "Mike");
// yearsUntilRetirement(1969, "Jane");

//fn expression
// var occupation = function (job, firstName) {
//   switch (job) {
//     case "teacher":
//       return firstName + " teaches kids how to code.";
//     case "driver":
//       return firstName + " drives an uber in Lisbon";
//     case "designer":
//       return firstName + " design's beautiful websites.";
//     default:
//       return firstName + " does something else";
//   }
// };

// console.log(occupation("designer", "John"));

//****** ARRAYS *****/

// var names = ["John", "Mark", "Jane"];
// var years = new Array(1990, 1969, 1948);
// console.log(names.length);
// //MUTATE ARRAYS
// names[1] = "Ben";
// names[names.length] = "Mary";
// console.log(names);
// //DIFFERNT DATA TYPES
// var john = ["John", "Smith", 1990, "teacher", false];

// //METHODS APPLIED TO ARRAYS
// john.push("blue");
// john.unshift("Mr.");
// john.pop();
// john.shift();
// console.log(john);

// console.log(john.indexOf("teacher"));

// var isDesigner =
//   john.indexOf("designer") === -1
//     ? "John is NOT a designer"
//     : "John is designer";
// console.log(isDesigner);

//Challenge 3

// var bills = [48, 124, 268];

// function tipCalculator(bill) {
//   var percentage;
//   if (bill < 50) {
//     percentage = 0.2;
//   } else if (bill >= 50 && bill < 200) {
//     percentage = 0.15;
//   } else {
//     percentage = 0.1;
//   }
//   return percentage * bill;
// }

// console.log(tipCalculator(48));

// var tips = [
//   tipCalculator(bills[0]),
//   tipCalculator(bills[1]),
//   tipCalculator(bills[2]),
// ];
// console.log(tips);

// var finalAmount = [
//   bills[0] + tipCalculator(bills[0]),
//   bills[1] + tipCalculator(bills[1]),
//   bills[2] + tipCalculator(bills[2]),
// ];
// console.log(finalAmount);

////// OBJECTTS & PROPERTIES ///////////

/////Object Literal
// var john = {
//   firstName: "John",
//   lastName: "Smith",
//   birthYear: 1990,
//   family: ["Jane", "Mark", "Bob", "Emily"],
//   job: "Teacher",
//   isMarried: false,
// };

// console.log(john.family);

// /////New object syntax
// var jane = new Object();
// jane.firstName = "Jane";
// jane.birthYear = "1986";
// jane["lastName"] = "Smith";
// console.log(jane);

// Objects & Methods //

// var john = {
//   firstName: "John",
//   lastName: "Smith",
//   birthYear: 1992,
//   family: ["Jane", "Mark", "Bob", "Emily"],
//   job: "Teacher",
//   isMarried: false,
//   calcAge: function () {
//     this.age = 2018 - this.birthYear;
//   },
// };

// console.log(john);

///// Challlenge 4  /////

// Mark{mass= 50kg height= 1.2m}
// John{mass= 70kg height= 1.6m}

//masses
// var massMark = "50 + kg";
// var massJohn = "70 + kg";
// //heights
// var heightMark = "1.2 + m";
// var heightJohn = "1.2 + m";

// //BMI's
// var bmiMark = massMark / (heightMark * heightMark);
// var bmiJohn = massJohn / (heightJohn * heightJohn);

// var markBigger = bmiMark > bmiJohn;

// var john = {
//   firstName: "John",
//   lastName: "Carter",
//   mass: 70,
//   height: 1.2,
//   calcBmi: function (mass, height) {
//     return john.mass * (john.height * john.height);
//   },
// };

// var mark = {
//   firstName: "Mark",
//   lastName: "Peters",
//   mass: 50,
//   height: 1.6,
//   calcBmi: function (mass, height) {
//     return mark.mass * (mark.height * mark.height);
//   },
// };

// if (john.calcBmi > mark.calcBmi) {
//   console.log(
//     john.firstName,
//     john.lastName + " has the highest BMI of ",
//     +john.calcBmi(),
//   );
// } else if (mark.calcBmi > john.calcBmi) {
//   console.log(
//     mark.firstName,
//     mark.lastName + " has the highest BMI of ",
//     +mark.calcBmi(),
//   );
// } else {
//   console.log(
//     "Both " + john.firstName + "and" + mark.firstName + " have the same BMI",
//   );
// }

//////////// LOOPS AND ITERATIONS  ////////////

// // For Loop
// for (var i = 0; i < 10; i += 2) {
//   console.log(i);
// }

// var john = ["John", "Smith", 1990, "designer", false];
// console.log(john);

// for (var i = 0; i < john.length; i++) {
//   console.log(john[i]);
// }

// // While loop
// var i = 0;
// while (i < john.length) {
//   console.log(john[i]);
//   i++;
// }

// // Continue & break statements //

// for (var i = 0; i < john.length; i++) {
//   if (typeof john[i] !== "string") continue;
//   console.log(john[i]);
// }

// // looping backwards
// for (var i = john.length; i >= 0; i--) {
//   console.log(john[i]);
// }

/// Challenge 5 //////

var john = {
  name: "John",
  bill: [124, 48, 268, 180, 42],

  calctip: function () {
    this.tips = [];
    this.totalAmount = [];
    var percentage;
    for (var i = 0; i < this.bill.length; i++) {
      if (this.bill[i] < 50) {
        percentage = 0.2;
      } else if (this.bill[i] >= 50 && this.bill[i] < 200) {
        percentage = 0.15;
      } else {
        percentage = 0.1;
      }

      this.tips[i] = this.bill[i] * percentage;
      this.totalAmount[i] = this.bill[i] + this.bill[i] * percentage;
    }
  },
};

john.calctip();
console.log(john);
