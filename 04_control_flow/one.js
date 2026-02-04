//----------------Control flow ---------

// Control statement = With the help of control or conditional statement we can control the flow of program

// ------------ These are of three types ---------

// 1. Conditional Statements (Decision Making)

// Used when you want the program to decide something

// If , If else , else if , else

// 2. Loops (Repetition)

// Used when you want to repeat some code.

// for , while , do while , for in (arrays, strings) , for of (objects)

//3. Break & Continue

// break → exit the loop completely.

// continue → skip current iteration and go to next.

//--------------------------------- Relatonal operator/Comparison operator------------------------


// Relatonal operator/Comparison operator = when we have to compare two or more variable then we use use relational operator .

//                  We can't use relatonal operator directly we use control statement or conditional statement

// 🔹 1. < (Less than)

// Checks if left side is smaller than right side.

// if (5 < 10) { console.log("true"); } // ✅ true

// 🔹 2. > (Greater than)

// Checks if left side is bigger than right side.

// if (10 > 5) { console.log("true"); } // ✅ true

// 🔹 3. <= (Less than or equal)

//  Checks if left side is less or equal to right side

// if (5 <= 5) { console.log("true"); } // ✅ true

// 🔹 4. >= (Greater than or equal)

//  Checks if left side is greater or equal to right side

// if (10 >= 10) { console.log("true"); } // ✅ true

// 🔹 5. = (Assignment operator ❌ Not for comparison)

// 👉 This is used to store a value in a variable, not to compare.

// let x = 10; // ✅ means put 10 inside x


// ⚠️ If you mistakenly use = inside if, it won’t compare, it will assign — which is a common bug.

// 🔹 6. == (Loose equality)

// 👉 Checks values only, ignores data type.

// console.log(5 == "5"); // ✅ true (value same, type ignored)

// 🔹 7. === (Strict equality)

// 👉 Checks value + type both.

// console.log(5 === "5"); // ❌ false (number ≠ string)
// console.log(5 === 5);   // ✅ true

// 🔹 8. != (Loose not equal)

// 👉 Checks if values are not equal (ignores type).

// console.log(5 != "5"); // ❌ false (values same)
// console.log(5 != 10);  // ✅ true

// 🔹 9. !== (Strict not equal)

// 👉 Checks if values OR types are different.

// console.log(5 !== "5"); // ✅ true (different type)
// console.log(5 !== 5);   // ❌ false (same value + type)

//---------------------------- If syntax ---------------

// if (condition) {
//           true statement
// }

//---------------------------- Practice questions ---------------

// 🔹 Q1

// Write a program that checks if a number is greater than 100.
// If true, print "Big number".

//Ans 

// const num = 150;
// if(num > 100){
//           console.log("Number is grater than 100")
// }

// 🔹 Q2

// Check if a variable age is 18 or more.
// If yes, print "You are an adult".

// const age = 22;
// if(age >= 18){
//           console.log("You are an adult ")
// }

// 🔹 Q3

// Check if a string city is equal to "Delhi".
// If yes, print "Welcome to Delhi".

// let city = "Delhi"
// if ( city === "Delhi"){
//           console.log("Welcome to Delhi")
// }

// 🔹 Q4

// Check if a number is even (hint: use % 2 == 0).
// If yes, print "Even number".

// let number = 10
// if(number % 2 == 0){
//           console.log("Even number")
// }

// 🔹 Q5

// Check if two variables a and b are not equal (!==).
// If yes, print "Values are different"
// .

// let a = 3
// let b = 4

// if(a !== b){
//           console.log("Values are different")
// }

//-------------------------- If else combine ----------------------


// The if–else statement is used to make decisions in a program.

// if → checks a condition, and if it is true, runs the code inside.

// else → runs when the condition is false

//------------------------ Practice que.s on if else -----------------

// 🔹 Q1

// Check if a number is positive.

// If yes → print "Positive number"

// Else → print "Not positive"

// let num = 22
// if(num % 2 == 0 ){
//           console.log("Positive number")
// }
// else{
//           console.log("Not positive")
// }

// 🔹 Q2

// Check if age is 18 or more.

// If yes → print "You can vote"

// Else → print "You cannot vote"

// let voterage = 16
// if(voterage >= 18){
//           console.log("You can vote")
// }
// else{
//           console.log("You cannot vote ")
// }

// 🔹 Q3

// Check if a number is even or odd.

// If even → print "Even number"

// Else → print "Odd number"

// let numb = 33
// if (numb % 2 == 0) {
//           console.log("Even number")
// }
// else{
//           console.log("Odd number")
// }
// 🔹 Q4

// Check if a string password is equal to "1234".

// If yes → print "Access granted"

// Else → print "Access denied"
// let password = "1234"
// if (password === "1234") {
//           console.log("Access granted")
// }
// else{
//           console.log("Access denied")
// }
// 🔹 Q5

// Check two numbers x and y.

// If they are equal → print "Numbers are equal"

// Else → print "Numbers are not equal"

// let x = 12
// let y = 5
// if( x == y ){
//           console.log("Numbers are equal")
// }
// else{
//                     console.log("Numbers are not equal")

// }

// ---------- Now multiple condition of If - else questions ---------------


// Q1. Grade Checker

// Write a program to check student marks and print grade:

// 90 and above → "A"

// 75 to 89 → "B"

// 50 to 74 → "C"

// Below 50 → "Fail"

let marks = 67

if(marks >= 90){
          console.log("Your grade is = A")
}
else if(marks >= 75){
          console.log("Your grade is = B")
}
else if(marks >= 50){
          console.log("Your grade is = C")
}
else{
          console.log("You are fail study more")
}

// Q2. Temperature Check

// Write a program that checks temperature:

// Above 30 → "Hot day"

// Between 15 and 30 → "Pleasant day"

// Below 15 → "Cold day"

let temperature = 23
if (temperature > 30){
          console.log("Hot dry")
}
else if(temperature >= 15){
          console.log("Pleasant day")
}
else{
          console.log("Cold dry")
}


// Q3. Number Sign Check

// Write a program to check if a number is:

// Greater than 0 → "Positive"

// Equal to 0 → "Zero"

// Less than 0 → "Negative"

let num = -6
if(num > 0){
          console.log("Positive")
}
else if(num == 0){
          console.log("Zero")
}
else{
                    console.log("Negative")

}

//---------------------------- && and || -- Logical operator ------------------

// 1. && (Logical AND)

// It means both conditions must be true.

// If any condition is false → whole result is false

//------------------

// 2. || (Logical OR)

// It means at least one condition must be true.

// If both are false → result is false.

//-------------------Practice on && and || --------------

// Q1️⃣

// Check if a number is between 10 and 20 (inclusive).
// 👉 Use &&.

let mynumber = 5
if (mynumber <=20 && mynumber >= 10) {
          console.log("No is beteen 10 and 20")
}
else{
            console.log("No is not beteen 10 and 20") 
}

// Q2️⃣

// Check if a person can get a discount if they are a student OR above 60 years old.
// 👉 Use ||.

let student = true
let above60 = false

if (student || above60 ) {
          console.log("Can get discount")
}
else{
          console.log("No discount")
}

// Q3️⃣

// Check if a number is positive AND even.
// 👉 Use &&.

let thenumb = 47
if (thenumb > 0 && thenumb % 2 == 0) {
          console.log("Number is positive and even")
}
else{
          console.log("Condition is not true")
}

let n = 55
if (n > 0) {
          if (n % 2 == 0) {
                    
                    console.log("Number is positive and even")
          }
}
else{
          console.log("Condition is not true")
}


// Q4️⃣

// Check if today is a weekend OR holiday to print "Enjoy your day".
// 👉 Use ||.

let weekend = true
let holiday = false
if (weekend || holiday) {
          console.log("Enjoy your day")
}
else{
          console.log("No holiday")
}

//------------------------------


