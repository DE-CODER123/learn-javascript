// // super- a keyword is used to classes  to call the constructor  or  access the properties and methods of a parent (superclass)
// /* this the object
//  super the parent */


// class Animal {

//     constructor(name, age){
//         this.name = name;
//         this.age = age; 
//     }

//     move() {
//         console.log(`${this.name} is moving`);
//     }

// }

// class Rabbit extends Animal {

//     constructor(name, age, runSpeed){
//         super(name, age); // Call the constructor of the parent class Animal
//         this.runSpeed = runSpeed;
//     }

// } 
// class Dog extends Animal {

//     constructor(name, age, runSpeed){
//         super(name, age); // Call the constructor of the parent class Animal
//         this.runSpeed = runSpeed;
//     }

// }
// class Cat extends Animal {

//     constructor(name, age, runSpeed){
//         super(name, age); // Call the constructor of the parent class Animal
//         this.runSpeed = runSpeed;
//     }

// }

// const rabbit = new Rabbit('Bunny', 2, 15);
// const dog = new Dog('Buddy', 3, 20);
// const cat = new Cat('Whiskers', 1, 10);

// console.log(rabbit);
// console.log(dog);
// console.log(cat);

// cat.move()