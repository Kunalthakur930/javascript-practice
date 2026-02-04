// 2 . By using Constructor

const tinderUser = new Object()
tinderUser.id = "123abc"
tinderUser.name = "Tom"
tinderUser.isLoggedin = true

//console.log(tinderUser)  // it shows basic all output - { id: '123abc', name: 'Tom', isLoggedin: true }

//*************Other examples in which object is used in objects and object so on.....

const regularUser = {
          email : "Thakurkunal99260@gmail.com",
          fullname : {
                    userfullname : {
                              firstname : "kunal",
                              middlename : "singh",
                              lastname : "thakur"
                    }
          }
} //-> In these object regularuser we used nested several objects are in one object

//console.log(regularUser) // all output
//console.log(regularUser.email) // email output - Thakurkunal99260@gmail.com
//console.log(regularUser.fullname) // ouput is - {  userfullname: { firstname: 'kunal', middlename: 'singh', lastname: 'thakur' }}

//console.log(regularUser.fullname.userfullname.middlename) // output is -> singh

//******** To join multiple objects in one object */

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

//const obj3 = Object.assign({},obj1,obj2) // 1st ex -  assign used to joins mult.objects in one object ---this {} bracket is target and other obj1,2 are source we need to use {}

const obj3 = {...obj1,...obj2} //2nd ex - it ouput also same as assign

// console.log(obj3)

//-------Values from database

const users = [
          {
                    id:1,
                    email:"kunal@google.com"
          },
          {
                    id:1,
                    email:"kunal@google.com"
          },
          {
                    id:1,
                    email:"kunal@google.com"
          },
]

users[1].email
// console.log(tinderUser) // to see all keys first

// console.log(Object.keys(tinderUser))  // output is -> [ 'id', 'name', 'isLoggedin' ]
// console.log(Object.values(tinderUser))  // output is -> [ '123abc', 'Tom', true ]
// console.log(tinderUser.hasOwnProperty('isLoggedin'))  // to check whether this key value is present in obj or not ---> output is -- true

//--------------------Objects destructing------------

const course = {
          coursename : "js in hindi",
          price : "999",
          courseinstructor : "hitesh"
}

//console.log(course.courseinstructor) //normal way to print courseinstructor value -> hitesh

const {courseinstructor} = course //by this way we can print courseinstructor value instead of adding (course.courseinstructor)
const {courseinstructor: Instructor} = course //this is also same but now i can use intructor 

// console.log(courseinstructor)
// console.log(Instructor)

//---------------JSON talk

// {
//           "name" : "kunal",
//           "price" : "free",
//           "coursename" : "free"

// } // in the form of object

// [
//           {},
//           {},
//           {}
// ] //in the form of array 
