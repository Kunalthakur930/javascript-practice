//*********************** Functions ****************** */

// A function is a block of code that performs a task.
// 👉 You write it once and reuse it many times

function saymyname(){
          console.log("k")
          console.log("u")
          console.log("n")
          console.log("a")
          console.log("l")
          
}
//saymyname() // calling the function 

//function -> is keyword
//saymyname -> name of function 
// ()  -> parenthesis for function
// {}  -> we store value of function 

//to print
//saymyname -> reference 
// () -> execute

// now our function will execute

//------------------------- basic operaton of addition in function

// function addtwonumbers (number1,number2){  // (number1,number2) -> these are parameters 
//           console.log(number1 + number2)
// }

// addtwonumbers(3 , 4) // (3,4) -> these are argument 

//-----------------------------

function addtwonumbers(number1,number2){
          let result = number1 + number2  // taking result as varable and 
          //return number1 + number2 // we can print ouput by this way also
          return result // return is for if used bresis then we need to write return
          
}

const result = addtwonumbers(33,44)  // we stored function in a variable result
//console.log("Result is : ",result) // called the result 

//--------------------------

function loginUserMsg(username){
          return `${username} just logged in`
}
//loginUserMsg("kunal") // now ouput is not showm because we not console it and not stored username value in variable

//console.log(loginUserMsg("kunal")) // now output is -> kunal just logged in

//----------------------------------rest and spread operator

// function calculateCartPrice(...num1){ // this ... is spread or rest operator
//           return num1
// }
// console.log(calculateCartPrice(200,344,54,32)) // output is -> [ 200, 344, 54, 32 ] in the form of arr

//----------------other ex

// function calculateCartPrice(num1){ // if we not use spread operator than
//            return num1
// }

// console.log(calculateCartPrice(200,344,54,32)) // output is -> 200 because output will print only 1 value not all 

//---------------------------- other ex

function calculateCartPrice(val1,val2,...num1){ // here 1 , 1 value will print in val1 and val2 rest all values will print num1 because of rest or spread operator 
           return num1
}

//console.log(calculateCartPrice(200,344,54,32))

//-------------------------- Passing object in function

// const user = {
//           username : "kunal",
//           price : 199
// }

// function handleobject(anyobject){ // handleobject-function name , anyobject is parameter
//           console.log(`my name is ${anyobject.username} and price is ${anyobject.price}`) // pass bothusername and price in `` -> hactic 
// }

// handleobject(user)

//----------------------other ex

const user = {
          username : "kunal",
          price : 199
}

function handleobject(anyobject){
          console.log(`my name is ${anyobject.username} and price is ${anyobject.price}`)
}

handleobject({
          username : "sam", price : 200 // we can direct pass username and price value here 
          // output is my name is sam and price is 200
})


//------------------ other ex in the form of arr

const myNewarray = [ 100, 200, 300, 400] //here we took arrex

function returnsecarr(getarray){ 
          return getarray[1] // now return getarray[1] -> because we want 1 value 
}
console.log(returnsecarr(myNewarray)) // output is 200
console.log(returnsecarr([2,3,4])) // output is 3 -> by passsing direct value 


