const myNums = [1,2,3]

// const myTotal = myNums.reduce( function (acc, currva){
//           console.log(`acc is ${acc} and currval is ${currva}`)
//           return acc + currva
// },0)

const myTotal = myNums.reduce((acc, currva) => acc + currva, 0)

//console.log(myTotal)

//----------------------shopping cart ex 

const shoppingcart = [
          {
                    itemName : "js course",
                    price: 999
          },
          {
                    itemName : "full stack dev course",
                    price: 10999
          },
          {
                    itemName : "py course",
                    price: 3999
          },
          {
                    itemName : "c++ course",
                    price: 5999
          },
]

const priceTopay = shoppingcart.reduce((acc, item)=> acc + item.price, 0)
console.log(priceTopay)
