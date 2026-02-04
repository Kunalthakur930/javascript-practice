// Loops

// for of

const arr = [1,2,3,4,5]

for (const num of arr) {
      //console.log(num)    
}

const greetings = "hello world!"

for (const greet of greetings) {
          //console.log(`Each char is ${greet}`)         
          
}

// Maps = It holds unique key values

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States Of America")
map.set('FR', "France")

// console.log(map)

// for (const [key, value] of map) {
//           console.log(key, ':-', value)
          
// }

// for (const  key of map) { // isse normal may dono value aajayegi jaise upar aai thi
//       console.log(key)
      
// }

for (const [key, value] of map) { // isse key aur val dono alag aayegi because hamne [] mai key aur val use kiya h
      //console.log(key, ":-", value)
      
}

// for of loop - now object mai use krege

const myObject = {
      game1 : 'Pubg',
      game2 : 'Bgmi'
}

for (const [key, value] of myObject) {
      console.log(key, ':-', value)
} // iss tarah obj mai use krne se output nahi ayega 





