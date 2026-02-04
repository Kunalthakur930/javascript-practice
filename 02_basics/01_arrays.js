// ------------------------Arrays----------------------

//There are 3 ways to write arr

//1

const myArr = [22,3,3462,8,543]
//console.log(myArr)  

//2

const myHeroes = ["Shaktiman","Shiva","Naagraj"]
//console.log(myHeroes)

//3

const myArr2 = new Array(1,2,3,4,3,5)
//console.log(myArr2[3]) 

// -----------------------------Array Methods------------------

const myarr3 = [11,22,33,44,55]
//console.log(myarr3) 
// myarr3.push(345)    //used to add elements in arr but it adds element at last position
// myarr3.push(348)    //used to add elements in arr but it adds element at last position

// myarr3.pop()        // delete element of arr but the last one

//myarr3.unshift(9)  //add element at the front position of arr = we want to write parameter-means (9)

//myarr3.shift() //deletes first element of the arr  and no parameter () 

// console.log(myarr3.includes(33)) //to search element is present in arr or not like 33 it is present so output is -true
// console.log(myarr3.includes(3)) //to search element is present in arr or not like 3 it is  not present so output is -false

// console.log(myarr3.indexOf(22))  //to find element is at which position in arr
// console.log(myarr3.indexOf(4))   //to find element is at which position but(4 ) is not in arr so output is =(-1)

const newArr = myarr3.join() //to join both arr but in string form 
//console.log(myarr3)
//console.log(newArr) //now both arr=myarr3 and newArr are join in string form output is = 11,22,33,44,55

//----------------------------Most imp interview queof arr----------------

// Slice and Splice

const myArr1 = [0,11,22,33,44,55]
console.log("A",myArr1) //Print all elements of arr normal method output = A [ 0, 11, 22, 33, 44, 55 ]

const myn1 = myArr1.slice(0,3) //In this slice it prints from index we given like (0) To what last element we given here(3) but it not includes it (3) and givs output = 0,11,22
console.log(myn1)  //it print from which index we give him like slice(0,3) so output is 0,11,22 it not last value here(3) is 33
console.log("B",myArr1) //output is our original arr = B [ 0, 11, 22, 33, 44, 55 ]

const myn2 = myArr1.splice(1,3) //Splice method removes given index to index leki(1,3)

console.log("C",myArr1)  // So 11,22,33 are removed and rest is printed c[0,44,55]
console.log(myn2) //now myn2 becomes as [11,22,33]

//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------


          //        Methods For array :-

          //        1.
          //var arr = [12,23,34,45,56,67,78,89,99]
          //a=arr.length          //   --> This method counts all the elements of array and shows output.
          //document.write(a);

          //         2.
          // var arr = [12,23,34,45,56,67,78,89,99]
          // arr.push(54)         //   --> It add the element at the last of the array 
          // document.write(arr);

          //        3.
          // var arr = [12,23,34,45,56,67,78,89,99]
          // arr.shift()          //    --> It deletes the first element of array
          // document.write(arr);

          //        4.
          // var arr = [12,23,34,45,56,67,78,89,99]
          // arr.unshift(22)      //    --> It add the element at the first position of array
          // document.write(arr);

          //        5.
          // var arr = [12,23,34,45,56,67,78,89,99]
          // arr.pop()               //    --> It deletes the last element of the array
          // document.write(arr);

          //        6.
          // var arr = [1,2,3,4,5,6,7,8,9]
          // arr.splice(2,1,44)  
          // //--> it also add element but we want to give position and item to delete like - 2 is position and 0 no.of items to delete.
          // document.write(arr);

          //        7.
          // var arr = [[1,2],[3,4],[5,6],[7,8,9]]
          // a=arr.flat()  // --->  It creates a new array with the elements of sub-arrays
          // document.write(a);

          //        8.
          // var arr = [11,22,33,44,55,66]
          // a=arr.at(2)      // --->  This at() method returns the indexed element which we describe the position
          // document.write(a);

          //        9.
          // var arr = [1,2,3,4,5,6,7,8,9]
          // a=arr.join(">")   //  --> the join method adds the given seperator between the element of the array into a string 

          // document.write(a);

          //        10.
          // var arr1 = [1,2,3,4,5,6,7,8,9]
          // var arr2 = [9,8,7,6,5,4,3,2,1]
          // a=arr1.concat(arr2)   //   --> the concat method merges both arrays in same array

          // document.write(a);








