// // class - {E56 feature} povides a more structured way to work with objects compared to traditional constructor  functions  example static keyword, inheritance, encapsulation

// class Product{
//     constructor(name, price){
//         this.name = name;
//         this.price = price;
//     }
//     displayProduct(){
//         console.log(`Prduct: ${this.name}, Price: $${this.price}`);
//     }

//     calculateTotal(salesTax){
//        return this.price  + (this.price * salesTax);
//     }
// }

// const salesTax = 0.05; //5% sales tax

// const Product1 = new Product("Laptop", 1200, salesTax);
// const Product2 = new Product("Phone", 800, salesTax);



// Product1.displayProduct(); // Product: Laptop, Price: $1200
// Product2.displayProduct(); // Product: Phone, Price: $800

// const total1 = Product1.calculateTotal(salesTax); // 1260
// const total2 = Product2.calculateTotal(salesTax); // 840

// console.log(total1);
// console.log(total2);