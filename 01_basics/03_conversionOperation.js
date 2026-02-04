let score = "33"

//console.log(typeof score) //The type is number because 33 is written without (double codes, "")
//console.log(typeof (score)) //We can print it by other method also by using ().

//If we write "33" in this form . Then it shows type is string because it is written in double codes "".

let valueInNumber=Number(score) 

//Always write declaration in capital ex.Number,Boolen,String

//We assign the value of score in Number
//console.log(typeof valueInNumber) //Now the value is "33" in string form, But the output shows Number because we declared it in the upper line
//console.log(valueInNumber)  //If score is "33", then output is of (valueInNumber) is 33. because we declared it in upper 2 lines

// if let score = true
// output is = 1 

// let score = null
// output is = 0

// let score = undefined
// output is = nan

// let score = "kunal"
// output is = nan

//--------------------Boolen-------------

let isLoggedin=1

let boolenofisLoggedin = Boolean(isLoggedin)
//console.log(boolenofisLoggedin) //Because we declared boolen form in the upper line

// 1 = true , 0 = false
// "" = false =>Because we not wrote value in it
// "kunal" = true  =>Because there is a value in it

//------------------------String----------------

let someNumber= 33
let stringNumber = String(someNumber)
//console.log(stringNumber); //output shows only 33
//console.log(typeof stringNumber); // Now its type is string ,because we declared it in upper lines



//--------------------------Operation------------------------------

//Operation = Operations (or operators) in JavaScript are used to perform actions on values or variables — like adding, comparing, or assigning.

//Types of operations there are 5 types

// 1. Arithmetic Operators
// Used for math calculations.

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2/2);
// console.log(2%7);
// console.log(2**2);



// 2. Assignment Operators
// Used to assign values to variables.

// 3. Comparison Operators
// Used to compare values (result is true or false).

// 4. Logical Operators
// Used for logic between values

// 5. String Operators

//-----------------------

let value = 4

let negvalue = -value
//console.log(negvalue); //output shows -neg..value because we declared it in the upper line

let str1 = "hello"
let str2 = "kunal"

let str3 = str1 + str2
//console.log(str3); //it adds both str1 and str2

// console.log("1" + 2);  // 12
// console.log("1" - 2);  // -1
// console.log("3" * "2");  // 6
// console.log(1 + "2");  // 12
// console.log("1" + 2 + 2); //122
// console.log(1 + 2 + "2");  //32

//This all upper operations are follows js rules 

//console.log(3 + 3 * 5 % 3);


// console.log(true);  //the conversion of true is true
// console.log(+true); //the conversion of +true is 1 ,because true value is 1
// console.log(+""); //because this empty string so value is 0

let gameCounter=100

gameCounter++
++gameCounter

console.log(gameCounter); //the output in both cases will be 101 













