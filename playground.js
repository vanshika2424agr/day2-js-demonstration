//function in javascript(Traditional)
function add(a,b){
    return a+b;
}
console.log('add():',add(10,20))

//Arrow function
 const addarrow = (a,b) => a+b;
 console.log("add: ",addarrow(10,30))

 const addarrow1 = (a,b) =>{
    return a+b;
 }
 console.log("add: ",addarrow1)   //add:  [Function: addarrow] o/p*/

 //Arrow function with single parameter
 const greet = name => 'Namaste, '+ name
console.log(greet('Vanshika'))

// //Arrow function with multiline definition
const greeting = name => {
    //multiline statements
    //let is keyword to  create a local variable,introduced in ES6 version of js var is traditional keyword
    let message ='WELCOME TO PLAYGROUND.JS, '
    return `${message} ${name} enjoy`
}
// const greeting = (name='Guest')=>   // passing default va;ue
console.log(greeting('Vanshika'));

const square = (a) => a*a
console.log('Square is : ',square(5))

//Arrow function and array
const numbers = [] 
const list = [1,2,3,4,5] //dynamic
console.log(`number: ${numbers}`)
console.log(`list: ${list}`)
console.log(`list[2]: ${list[2]}`)
console.log(typeof(numbers))
//methods of array object 
list.push(6)
console.log(`after appending list: ${list}`)
list.pop() //remove last elemement
console.log(`after poping list: ${list}`)

//using map() in list (array object)
let doubled= list.map(
    n => n*2
)
console.log(`doubled: ${doubled}`)

const age = 2
const check = age>=18? "Adult" : "Minor"
console.log(check)