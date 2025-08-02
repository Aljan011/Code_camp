// const fruits = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

// console.log(fruits.slice(0, 4))
// console.log(fruits);

// console.log(fruits.splice(0,3, 'coconut'));
// console.log(fruits);

// for (let fruit of fruits) {
//     console.log(fruit);
// }

// fruits.unshift('fig', 'grape');
// console.log(fruits);

// const obj = {
//     a:1,
//     b:2,
//     c:3,
//     d:4
// };

// for (let key in obj) {
//     console.log(obj[key])
// }

// fruits.forEach((value , index) => {
//     console.log(index, value);
// })

// const mappedFruits = fruits.map((value, index) => {
//     return {
//         fruit:value,
//     };
// })

// console.log(mappedFruits);

// let a = prompt("enter a string: ");
// let b = "";

// for (let i = a.length - 1; i>=0; i--) {
//     b +=a[i];
// }
// console.log(b);

let d =0;
let i ;
let j;
let a = prompt("enter the number: ");

while(isNaN(Number(a)) || a === "" || a === null) {
    a = prompt("enter  valid number:");
}

for ( i = 0; i <=(a.length-1)/2; i++) {
for ( j = a.length - 1 ; j >= a.length-1-i; j--) {
if (a[i] === a[j]) {
    d++;
}

}
}
if (d === ((a.length - 1) / 2) +1){
    console.log("palindrome");
}else {
    console.log("not a palindrome");
}
