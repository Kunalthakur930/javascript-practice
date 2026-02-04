"use strict" //=> We use use strict because by it the system treats all codes as newer version of java srcipt

// alert(3+4)  We are using node js , alert is possible in browser

// console.log(3+3) 
//                     //We took here space to manage readability 
// console.log("Kunal")


let name="Kunal"
let age=21
let isLoggedin=true


//Data types are of 2 main types few are examples

// Primitive data type = 7 types

//number => 2 TO Power 53 
//bigint => 671238093219348           => big number
//string => "Kunal"                   => used in "" and ''
//boolen => true/false                => 
//null   => standalone                => remains empty no value should be insert in it only write
//undefined =>                        => let state; now it call undefined because no value stored in it
//symbol => used for unique values 


const score = 100
const scopeValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id=Symbol('123')
const anotherid=Symbol('123')

const bigNumber=12345665433764523n

// Non Primitive (Reference)



// Array, Object, Functions

const heroes =["shaktiman","naagraj","doga"]  //Ex of array

let obj={
          name:"kunal",
          age:22,
}  //EX of object

const myFunction=function(){
          //console.log("Hello Kunal")
}


//Object

// console.log(typeof "Kunal thakur" ) // its type is string

// console.log(typeof null )  //Its type is object designed by java script 

// console.log(typeof undefined)  //Its type is undefined 


// let a = null   //Here a = null means a is empty 

// let b ;        //Here b is undefined means we arethinking to put a value in it

// console.log(a,b)
// console.log(typeof a,b)

//-------------------------all data types to see their type----------

//console.log(typeof score,scopeValue,isLoggedIn,outsideTemp,userEmail,id,anotherid,bigNumber);

//And their types is 

          //number 100.3 false null undefined Symbol(123) Symbol(123) 12345665433764523n


//-----------------------------------------------------

//Memory

//Stack (Primitive), Heap(Non-Primitive)


let myYoutubename="kohli"

let newytname=myYoutubename;
newytname="msdhoni";

// console.log(myYoutubename); //output is "kohli"
// console.log(newytname);     //output is "msdhoni"

//---------In stack memory the memory make changes on the copy data not original data

//-----------------------------------

//Now Heap Memory

let userOne={
          email:"kunal@gmail/com",
          upi:"kunal99@ybl"
}

let userTwo=userOne

userTwo.email="thakur@gmail.com"
userTwo.upi="thakur@ybl"

console.log(userOne.email) // output is "thakur@gmail.com"  
console.log(userTwo.email) // output is "thakur@gmail.com" in both cases because it affects on original data 

//But in heap memory it make and save changes on original data because it is heap




















//