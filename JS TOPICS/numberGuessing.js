// const minNum = 1;
// const maxNum = 100;

// const answer = Math.floor(Math.random() * (maxNum - minNum + 1 )) + minNum;

// let attempts = 0;
// let guess;
// let running = true;

// while(running){

//     guess = Number(prompt(`guess a number between ${minNum} - ${maxNum}`))
//     if(isNaN(guess) ||  guess < minNum || guess > maxNum){
//         alert("Enter a valid number")
//     }
//     else{
//         attempts++;
//         if(guess < answer){
//             alert("Too low try again")
//         }
//         else if(guess > answer){
//             alert("To high try again")
//         }else{
//             alert(`Correct the answer was ${answer}. It took you ${attempts} attempts`)
//             running = false
//         }
//     }
// }