// .toLocaleString - returns a string with a sensitive representation of a number

// number.toLocaleString("locale", {option});

//"locale" - specify the language (if set to undefined it defaults it to the Usbrowser default)
// options - objects with formating options

// let number = 123456.789;
// number = number.toLocaleString("en-US"); //UNITED STATE
// number = number.toLocaleString("hi-IN") // india

// number = number.toLocaleString("en-NG", {
//   style: "currency",
//   currency: "NGN",
// }); // ₦123,456.79

// console.log(number);
