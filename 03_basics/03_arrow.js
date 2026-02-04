//--------------------------- Arrow function -----------------

const user = {
          username : "kunal",
          price : 199,

          welcomeMessage : function (){
                    console.log(` ${this.username} , welcome to the website`) // this is used for current context between { to } bresis to bresis 

                    console.log(this) // if we execute this line and commant upper 3 lines then there will be all values of keyswill be shown  
          }
}
//user.welcomeMessage()
//user.username = "sam" // here we changed the context or value
//user.welcomeMessage() // now output will be -> sam , welcome to the website bec. we changed the value in the upper line


//-----------------------

function chai(){
          console.log(this)
}
//chai() // output will give many values bec. only this is used in bresis 

//----------------------- Basic arrow function

// synstax ->       () => {}

//------------------------- Ex-1 -- Explicit arrow function

const addTwo = (num1 , num2) =>{ 
          return num1 + num2
} //In this code we used {} so we need to use return 
//console.log(addTwo(3,5))

//--------------------------- Ex-2 -- Implicit arrow function

const addThree = ( num1, num2, num3) => num1 + num2 +num3

// In this implicit ex if we not use bresis then no need to use return , but we need to write the code in same line

console.log(addThree(2,3,4))

//-------------- Ex we can also write in this way

const addtwo = (num1 , num2) => (num1 + num2) // but in this we use ( ) after => 

console.log(addtwo(2,3))

//----------------






