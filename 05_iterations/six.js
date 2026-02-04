// const coding = ["js", "ruby", "java", "pythan", "cpp"]

// const values = coding.forEach( (item) =>{
//           console.log(item)
//           return item
// })

// console.log(values)  // values aajayegi lekin last mai undefined ayega kyu isse access nhi ho skta

//---------------------------Filter method

// const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums=myNums.filter( (num) =>  num > 5 ) // basic of filter method
// console.log(newNums)

//-----------another method for upper ex

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums=myNums.filter( (num) =>  {
         return num > 5  // yaha hamne return use kiya bina iske [] output bs aesha ayega aur kyuki scope{ } use kiya tha isliye
} ) // 
console.log(newNums)

//---------------------------book ex for filter method 

const books = [
          { title : 'Book One', genre : 'Fiction', publish : 1981,
           edition : 2004},
          { title : 'Book Two', genre : 'Non-Fiction', publish : 1982,
           edition : 2006},
          { title : 'Book Three', genre : 'History', publish : 1983,
           edition : 2004},
          { title : 'Book Four', genre : 'Fiction', publish : 1984,
           edition : 2005},
          { title : 'Book Five', genre : 'Non-Fiction', publish : 1985,
           edition : 2006},
          { title : 'Book Six', genre : 'History', publish : 1986,
           edition : 2008},
]

let newBooks = books.filter((bk) => bk.genre === 'History')

 newBooks = books.filter((bk) => {
          return bk.publish >= 1983 && bk.genre === 'History' })
console.log(newBooks)
