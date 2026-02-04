//------------------ Truthy and Falsy values -----------------

const userEmail = "kunal@gmail.com"

// if (userEmail) {
//           console.log("Got user email")
// } else {
//           console.log("no email")
// }

// Falsy values

// 0, -0, Big int 0n, "", null, undefined, Nan

// Truthy values

// "0", " ", 'false', [], {}, functin(){}

//-----------How to check arrays and  object if 0 then length

const userEmailid = ""
if (userEmailid.length === 0) {
          console.log("Array is empty")
}

//-------------------

const emptyObject = {}
if (Object.keys(emptyObject).length === 0) {
          console.log("Object is empty")
}
