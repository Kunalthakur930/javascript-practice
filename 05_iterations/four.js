// for in loop - for object

const myObject = {
          js : 'javascript',
          cpp : 'c++',
          rb : 'ruby',
          swift : 'swift by apple'
}

// for (const key in myObject) {
//           console.log(key)
// } // isse key ki values aajayegi

for (const key in myObject) {
          //console.log(`${key} shortcut for language ${myObject[key]}`)
} //isse for ex - js shortcut for language javascript - sari key aur unki values dono aajayegi

// - Now we use for in loop for arrays

const programming = ["js", "rb", "py", "java", "cpp"]

// for (const key in programming) {
//           console.log(key) // isse arrays ki kewal keys aayegi jaise 0,1,2,3,4 index
// }

for (const key in programming) {
          //console.log(programming[key])
} // isse unki values aayegi jaise js,rb,py etc..

// for in loop - for map

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States Of America")
map.set('FR', "France")
map.set('IN', "India")

for (const key in map) {
          console.log(key) // output kuch nhi hoga kyuki map iterable nhi hai
}