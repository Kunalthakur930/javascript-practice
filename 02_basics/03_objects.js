//-----------------------------Objects in Javascript---------------------

// An object in JavaScript is a collection of data (properties) and functions (methods).
// It stores data in key-value pairs.

// Think of it like a real-world object.
// 👉 Example: A car has properties (color, brand, model) and methods (start, stop)

//----1 . By Object literals

const JsUser = {
          name: "Kunal",
          "full name":"Kunal Thakur",
          age: 21,
          location: "Indore",
          email: "kunal1234@gmail.com",
          isLoggedin: false,
          lastLogindays: ["Monday","Wednesday"]
}

//console.log(JsUser)  // output shows all keys and their valuse
//console.log(JsUser.email) // output shows only email value
//console.log(JsUser["full name"]); // in these we given key full name in string form so wecannot accesss it by Jsuser.fullname by these form 

// --To change key value

JsUser.email = "thakur@gmail.com" // now email value is changed
//console.log(JsUser.email) // new output is thakur@gmail.com

//********** To freeze key values so no one can change it

//Object.freeze(JsUser) //Now no can change key values
JsUser.age = 22
//console.log(JsUser.age) // output is 21 because before we wrote age value 21 Deara <costar


//************ Interview que - how to declare sysbol and print it in object

const mySym = Symbol("key1")

const user = {
          [mySym]:"mykey1" //-We need to define key in [] bracket
}
//console.log(user[mySym]);  // we need to use square bracket to print symbol
//console.log(typeof user[mySym]); // to find type and type is string

// *************For greeting in object 

JsUser.greeting = function (){
          console.log("Hello i am kunal")
}

JsUser.greetingTwo = function (){
          console.log(`Hello i am kunal, ${this.name}`) //this is used to access object jsuser properties
}
console.log(JsUser.greeting()) // output is = Hello i am kunal
console.log(JsUser.greetingTwo()) // output is = Hello i am kunal, Kunal ->because we used ${this.name} -> So name kunal also printed





