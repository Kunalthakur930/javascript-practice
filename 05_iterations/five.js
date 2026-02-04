// for each loop

const coding = [ "js", "ruby", "java", "pythan", "cpp"]

// coding.forEach( function (values){
//           console.log(values) // yaha hamne callback function use kiya jasse sari values aa gayi ex- js,ruby etc
// } )

coding.forEach( (item)=>{
          //console.log(item) // yaha hamne arrow function use kiya aur output mai values aa gayi
})

function printMe(item){
          //console.log(item)
}


coding.forEach(printMe)

coding.forEach( (item,index,arr)=>{
          //console.log(item,index,arr)
} )
//-------------------For each in array objects

const myCoding = [
          {
                    languageName: "javascript",
                    languageFileName: "java"
          },
          {
                    languageName: "pythan",
                    languageFileName: "py"
          },
          {
                    languageName: "ruby",
                    languageFileName: "rb"
          },

]
myCoding.forEach((item1)=>{ //item1 => value mana hai jisse ham sare properties acces kr skte h
          console.log(item1.languageFileName)
})

