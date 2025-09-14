// closure- A function defined  inside of another function,the imner function has access to the  variables and scope of the outer function

// function outer(){
//  let message = "Hello"
//     function inner(){
//         console.log(message);
//     }
//     inner()
// }
// outer()

// function counterCreate() {
//   let count = 0;
//   function increment() {
//     count++;
//     console.log(count);
//   }
//   function getCount() {
//     return count;
//   }

//   return {increment, getCount};
// }

// const counter = counterCreate();
// counter.increment(); // 1
// counter.increment(); // 2

// console.log(counter.getCount()); // 2

// function game() {
//   let score = 0;

//   function increaseScore(points) {
//     score += points;
//     console.log(`+${points}pts`);
//   }
//   function decreaseScore(points) {
//     score -= points;
//     console.log(`-${points}pts`);
//   }
//   function getScore() {
//     return score;
//   }
//     return {increaseScore, decreaseScore, getScore};
// }

// const myGame = game();
// console.log(myGame.getScore()); // 0
// myGame.increaseScore(10); // 10
// myGame.decreaseScore(5); // 5
// console.log(myGame.getScore()); // 5