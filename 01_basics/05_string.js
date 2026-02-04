

//************************   String Methods   ******************* */

const name = "Kunal"

const age = 22

//console.log(`hello my name is ${name} and my age is ${age}`);  //Method to print string in advancedjs

const gameName = new String('india')

//console.log(gameName[0]);  //For string exact position value that is 'b' at 0. 
//console.log(gameName.__proto__);//not understood

//console.log(gameName.length)  //For length of string that is '4'.
//console.log(gameName.toUpperCase()) //For converting the full string to capital letters 

//console.log(gameName.charAt(3)); //To find string characters correct position
//console.log(gameName.indexOf('n')); //To find which char.of string is at which value


const myStr = 'indore'

const newString = myStr.substring(0, 2) //To find String char.values from lengthtolength ex.india =(0 to 2) ans=in  here 2 will not include means d

//console.log(newString)

//const anotherString = myStr.slice(-7, 3)  //This is also same but we can give negative starting here
//console.log(anotherString)

const str1 = "   hellokunal    "
//console.log(str1);
//console.log(str1.trim()); //To remove the front and back space of string
//console.log(str1.trimStart()); //To remove the beginning space's of string
//console.log(str1.trimEnd()); //To remove the last space's of string

const url = 'https://kunalthakur%20com'
//console.log(url); //to print string
//console.log(url.replace('%20','-'));  //to replace string values like we replace '.' to - output is https://kunalthakur-com
//console.log(url.includes('https'))    //to find this value https is present in string or not true because it is present in str
//console.log(url.includes('none'))     //same as up line but output is false because none is not present in str

const string0 = "hello java script i am kunal"
//console.log(string0.split(" ")) //split method used to convert str to arr
                              // and ex-" " ,now output is [ 'hello', 'java', 'script', 'i', 'am', 'kunal' ]


let items = "apple,banana,grapes";
let fruits = items.split(",");
console.log(fruits); //output removes , from str and print str as arr ,output is [ 'apple', 'banana', 'grapes' ]