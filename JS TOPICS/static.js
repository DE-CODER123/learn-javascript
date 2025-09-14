// // static - keyword that define properties  or method that belong to a class itself rather than the objects created from that class (class owns anything static, but not objects)

// // class MathUtil{
// //     static PI = 3.14159;

// //     static getDiameter(radius){
// //         return radius * 2;
// //     }
    
// //     static getCircumfrence(radius){
// //         return 2 * this.PI * radius;
// //     }

// //     static getArea(radius){
// //         return this.PI * radius * radius;
// //     }
// // }

// // console.log(MathUtil.PI);
// // console.log(MathUtil.getDiameter(12));
// // console.log(MathUtil.getCircumfrence(10));
// // console.log(MathUtil.getArea(10));

// class User{
//     static userCount = 0;

//     constructor(username){
//         this.username = username
//         User.userCount++
//     }

// }

// const user1 = new User("Joshua")

// console.log(user1.username);
// console.log(user.userCount);