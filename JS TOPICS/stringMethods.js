//string methods allows us to manipulate and work with text (strings)

// let userName = "BroCode";

// to get the  letter of a string individual we use their index posititon 
// let firstLetter = userName.charAt(0)
// console.log(firstLetter)


// to get the first index of a letter or word
// let indexPos = userName.indexOf("o")
// console.log(indexPos); 

//to get the length of a string 
// console.log(userName.length);

// to remove any whitespace

// console.log(userName.trim());

// to make a string all upper case use toUppercase() same for toLowercase()
//userName = userName.toLowerCase();, //userName = userName.toUpperCase();

//to repeat a string a number of times repeat(number of times)
//userName = userName.repeat(3);

//string slicing - create a substring from another string.
// thi s wont the oringinal value e.g string.slice(start, end)
// start - the begin of where the slicing should begin from
// end - end at a value but dont include that value
// mind you there work js index notations


// const fullName = "Joshua Nnorom"
// let firstName = fullName.slice(0, 6);
// let lastName = fullName.slice(7,14)
// console.log(firstName);
// console.log(lastName);

//--- example2 ---

// let firstName = fullName.slice(0, fullName.indexOf( " "))
// console.log(firstName); //getting the splice end with indexOf

