/************************NUM************************/

const score = 400
//console.log( score);

const balance = new Number(100.23)   
//console.log( balance);

//console.log(balance.toString())  //now balance value is converts to string but its type is object
//console.log(balance.toString().length) //now length is used for string length that is =3
//console.log(balance.toFixed(4)) //to fixed is used for number decimals digit like 100.23 and i set fixed(3) then output is 100.230 

const otherNumber = 12.432
//console.log(otherNumber.toPrecision(3)) //precision is used for exact value like here num is 12.432 and i print precision to 3 then output is 12.4 if precision is 6 then output is 12.4000 itadds 0 after values

const hundreads = 100000
//console.log(hundreads.toLocaleString('en-IN'))  // to add , to see how much back digits are there


/************************Math************************/

//console.log(Math); //only simple defination math is object and we see its further properties downside
// console.log(Math.abs(-5))  //it only changes negative values to positive .

// console.log(Math.round(6.6)) //it gives nearest roundof number like 6.6 it is closerto 7 so output is 7
// console.log(Math.ceil(4.3))  //it gives far value from decimal like 4.3 is too long to 5 so output is 5
// console.log(Math.floor(4.3)) //it gives smaller value from decimal like 4.3 is too closer to 4 so output is 4

// console.log(Math.min(2,3,4,5,11,6))  //the output gives min value from arr
// console.log(Math.max(2,3,4,5,11,6))  //the output gives max value from arr


//console.log(Math.random()) //this method always gives value from 0 to 1
//console.log((Math.random() * 10 ) + 1) //for values between 0 and 1 multiply it by 10 but now value alse can be 0.0132 in this case now also +1 , so values always be from 1 t0 10 
//console.log(Math.floor(Math.random() * 10 ) + 1) //now process is same but floor rounds up the value to lowest

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min) // by this the value is always greter than 10 and less or equal to 20