
//--------------------Array extra part----------------------

const marvel_heroes = ["thor","Ironman","spiderman"]
const dc_heroes = ["superman", "flash", "batman"]

//marvel_heroes.push(dc_heroes) //by this method we not get proper output that we want
//console.log(marvel_heroes) //output is [ 'thor', 'Ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]

const allHeros = marvel_heroes.concat(dc_heroes) //this method  gives correct output 
// console.log(allHeros) // Joins both arrays in one array -output is [ 'superman', 'flash', 'batman' ,'superman', 'flash',  'batman']

const all_new_heros = [...marvel_heroes,...dc_heroes] //this method name is spread used to merge both array
// console.log(all_new_heros) //Joins both arrays like concat


const anotherarr = [0,1,2,[3,4,5,],6,7,[8,9,[10,11,12,13],14,15],16,17]
const realarray=anotherarr.flat(Infinity) //This method connects all subarrays to one original array
//console.log(realarray)

//-----------------------Interesting case------------------------------

//console.log(Array.isArray("Kunal")) // we ask que then output is false because it is not array
//console.log(Array.from("Kunal")) // now output is -[ 'K', 'u', 'n', 'a', 'l' ] 

//console.log(Array.from({name:"Kunal"})) //now it gives empty [] array output is -[]

//----------------------

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3)) //This of method combines all set arrays into one array




  