// rest parameters = (...rest) allow a function work with a variable number of arguements by bundling them into an array

//   spread - expands an array into seperate elements
//   rest - bundles seperate elements into an array


// function openFridge(...foods){
//     console.log(foods);
// }

// const food1 = "pizza";
// const food2 = "hamburger";
// const food3 = "hotdog";
// const food4 = "sushi";

// openFridge(food1, food2, food3, food4)

function sum(...numbers){

    let result = 0;

    for(number of numbers){
            result += number;
    }
    return result

}
const total = sum(1, 2, 45)
console.log(`The total is ${total}`);