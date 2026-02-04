/************************************Dates**************************************** */ 

let myDate = new Date()
//console.log(myDate)  //Output is 2025-07-30T02:03:07.246Z .But this not looks well

// console.log(typeof myDate) //***to find myDate var type */

// console.log(myDate.toString())  //this method gives more correct time and date
// console.log(myDate.toISOString())  //this method gives more correct   time and date
// console.log(myDate.toJSON())  //this method gives more correct  time and date
// console.log(myDate.toLocaleString())  //this method gives  correct time and date
// console.log(myDate.toLocaleDateString())  //this method only gives today date no time 
// console.log(myDate.toDateString())  //this method gives only correct time


//-----------to declare our self date

let myCreatedDate = new Date(2025,0,24,6,8)
// console.log(myCreatedDate) //here i declare my self date output is= 2025-01-24T05:00:00.000Z

// console.log(myCreatedDate.toDateString()) // By this method date is is come in other format = Fri Jan 24 2025

// console.log(myCreatedDate.toLocaleString()) // By this method date and time is is come in other format = 1/24/2025, 6:08:00 AM

let myCreatedDate1 = new Date("2025-02-24")
console.log(myCreatedDate1.toLocaleString())  //in format yy mm dd


