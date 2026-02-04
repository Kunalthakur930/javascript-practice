//------------------------------- Switch statements -----------------

// 🔹 What is a switch statement?

// A switch statement is used to run one block of code from many choices.
// It is similar to using many if...else if...else, but it looks cleaner.

// Important:

// break is used to stop checking further cases.

// If you don’t use break, the program continues to the next case (called fall-through).

//--------------------------

const month = 4

switch (month) {
          case 1:
                    console.log("january")
                    break;
          case 2:
                    console.log("february")
                    break;
          case 3:
                    console.log("march")
                    break;
          case 4:
                    console.log("april")
                    break;

          default:
                    console.log("Invalid month")
                    break;
}

//---------------------------

const day = "wednesday"

switch (day) {
          case "sunday":
                    console.log("1")
                    break;
          case "monady":
                    console.log("2")
                    break;
          case "tuesday":
                    console.log("3")
                    break;
          case "wednesday":
                    console.log("4")
                    break;
          case "thursday":
                    console.log("5")
                    break;

          default:
                    console.log("Invalid day")
                    break;
}

//------------------------------Practice que ---------------------

// Question 1:
// Write a program using switch to display the name of a month when a user enters the month number (1 → January, 2 → February … 12 → December).
// 👉 What will happen if the user enters 13?


const Month = 8

switch (Month) {
          case 1:
                    console.log("january")
                    break;
          case 2:
                    console.log("february")
                    break;
          case 3:
                    console.log("march")
                    break;
          case 4:
                    console.log("april")
                    break;
          case 5:
                    console.log("may")
                    break;
          case 6:
                    console.log("june")
                    break;
          case 7:
                    console.log("july")
                    break;
          case 8:
                    console.log("august")
                    break;
          case 9:
                    console.log("sep")
                    break;
          case 10:
                    console.log("oct")
                    break;
          case 11:
                    console.log("nov")
                    break;
          case 12:
                    console.log("dec")
                    break;

          default:
                    console.log("Invalid month")
                    break;
}

// Question 2:
// You are making a grading system. Write a program using switch where:

// If grade = "A" → print "Excellent"

// If grade = "B" → print "Good"

// If grade = "C" → print "Average"

// If grade = "D" → print "Poor"

// For anything else → print "Invalid grade".

let grade = "B"
switch(grade){
          case "A" :
                    console.log("Grade is = A , Excellent")
                    break;
          case "B":
                    console.log("Grade is = B , Good")
                    break;
          case "C":
                    console.log("Grade is = C , Average")
                    break;
          case "D":
                    console.log("Grade is = D , Poor")
                    break;
          default:
                    console.log("Invalid grade")
                    break;
}

// Question 3:
// Write a program using switch to check the type of fruit.

// If fruit = "apple" → print "Apples are red"

// If fruit = "banana" → print "Bananas are yellow"

// If fruit = "grapes" → print "Grapes are green"

// Otherwise print "Unknown fruit"