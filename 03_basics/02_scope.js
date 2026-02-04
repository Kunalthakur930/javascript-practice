//------------------Scope 



//        Scope means: “Where in the code can I access (use) a variable or function?”

//        It decides the lifetime and visibility of variables.

//------------------normal 

let a = 10
const b = 20
var c = 30

// console.log(a)
// console.log(b)
// console.log(c)
// in this code the output will give 10,20,30 because we not used here scope

//-------------------

// 1. Global Scope 🌍

// Variables declared outside any function or block.

// Can be used anywhere in the code.

// let name = "Kunal";  // Global scope

// function sayName() {
//   console.log(name); // ✅ accessible
// }

// sayName();
// console.log(name);   // ✅ accessible

//-----------------

//2. Function Scope 🔧

//Variables declared inside a function are only available inside that function.

//They are not accessible outside.

// function test() {
//   let x = 10; // function scope
//   console.log(x); // ✅ accessible
// }

// test();
//console.log(x); // ❌ Error: x is not defined

//3. Block Scope 📦

//Variables declared with let or const inside { } can only be used inside that block.

//var ❌ does NOT follow block scope (it "escapes").

// if (true) {
//   let a = 5;   // block scope
//  const b = 10; // block scope
//   var c = 20;  // not block-scoped


// }
// console.log(a); // ❌ Error
// console.log(b); // ❌ Error
// console.log(c); // ✅ 20 (var escapes the block)

//-------------------------ex

// function one(){
//           const username = "kunal"
//           function two(){
//                     const website = " youtube"
//                      console.log(username)  //here username will print because we used to print it from global to block scope
//                     console.log(website) //here website will print bec. it is in the scope 
//           }
//           // console.log(website) // here website cannot print bec. we cannot print outside the scope we can access it in the scope 
//           two()
// }
// one()

//------------------- other ex

if(true){
          const username = "kunal"
          if(username === "kunal"){
                    const website = "youtube"
                    console.log(username + website) // yes username + website will print bec it is inside the scope
          }
          // console.log(website) //here website will not print bec it is outside of its scope
}
// console.log(username) //here username will not print bec it is outside of its scope







//************** Interesting ex  */

//console.log(addone(5)) // it works on both top and after { } also 
function addone(num){
          return num + 1
}
//console.log(addone(5)) // here also it works 


 //console.log(addtwo(10)) // here i cannot execute it because it is stored and declared in a const addtwo in the next line so it cannot execute
const addtwo = function (num){
          return num + 2
}
//console.log(addtwo(10)) // here it works because i print it after the declaration 
