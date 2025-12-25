
//simple function to log a message to the console
function Dosomething(){
    console.log("hello world");
}

// Arrow function to replace a traditional function
// you can use let , var or const to declare the function
// here we use const
// don't forget to export the function if you want to use it in another file

const greet = () => {
    console.log("Greetings from the arrow function!");
}


//example of a react component
// export function Welcome(){
//     return(
//         console.log("Welcome to the React component!")
//     );
// }
// Anonymous function assigned to a variable
// button onClick={
//     () => {
//         alert("Button clicked!");
//     }
// }>
// Click Me
// </button><







//example of a tenary operator
let age1 = 20;
let canVote = (age1 >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote);

// declaration  = ( condition ) ? value if true : value if false
 
//example of logical AND operator
// returns the second operand if the first is truthy
let age2 = 16;
let Drive = age2 >15 && "Yes, you can drive."
console.log(Drive);

// example of logical OR operator
//opposite of AND operator
let age3 = 14;
let Swim = age3 > 18 || "No, you cannot swim alone."
console.log(Swim); 

//objects in js

const person ={
    name:"Revaldo",
    age:25,
    city:"Harare"
}
//old way of accessing object properties
// const name = person.name;
// const age = person.age;
// const city = person.city;
///////////////////////////////////
//new way of accessing object properties using destructuring
const {name, age, city} = person;
console.log(person);

const person2 ={...person, name:"Nyasha"}; //spread operator to copy object and change name property
console.log(person2);

//Arrays and spread operator
const names = ["Revaldo", "Nyasha", "Tafadzwa"];
console.log(names);
const moreNames = [...names, "Kudakwashe", "Chipo"];
console.log(moreNames);


// Array , .map , .filter , .reduce

let fruits =["apple", "banana", "cherry", "date"];

//for loop is too  long , we can use .map to iterate through the array
fruits.map((fruit) => {
    console.log(fruit);
});

//filter method to filter out fruits that start with 'b'
let  cars =["BMW", "Audi", "Mercedes", "Bentley" , "BMW"];

cars.filter((car) => {
    return car !== "BMW";
})

//ASync await  fetch example

