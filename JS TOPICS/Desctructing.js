// desctructuring - allows extract from arrays or objects then assign them to variables in a convient way 
/* [] to destructure arrays
{} to destructure objects */

//--------------EXAMPLE 1-----------
// swap the values of two variables


// let a = 1;
// let b = 2;

// [a, b] = [b, a]; // destructuring assignment
// console.log(a);
// console.log(b);

//--------------EXAMPLE 2-----------
// destructuring an array of colors

// const  colors = ['red', 'green', 'blue', 'yellow'];

// [colors[0], colors[1]] = ['purple', 'orange']; // destructuring assignment
// console.log(colors);

//--------------EXAMPLE 3-----------
// destructuring an object

// const person1 = {
//     firstName: 'John',
//     lastName: 'Doe',
//     age: 30,
// }

const person2 = {
    firstName: 'Jane',
    lastName: 'Smith',
    age: 25,
}
// const {firstName, lastName, age} = person1; // destructuring assignment
// console.log(firstName);
// console.log(lastName);
// console.log(age);

//--------------EXAMPLE 4-----------
// destructuring a function parameters

// function displayPerson({firstName, lastName, age}){

//     console.log(`Name: ${firstName} ${lastName}, Age: ${age}`);

// }
// displayPerson(person2); // calling the function with an object