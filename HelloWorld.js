"use strict";
console.log("Hello World");
console.log("Hello World");
let nam = "abc"; //type is mentioned while declaration, this is type safety
let age = 20;
let isStudent = true;
let c = "bb";
c = "1";
let d = "dd";
const pi = 3.14; //can use without type, but it is ideal to mention type
const pi1 = 3.14;
var nm = "bbbbb";
var nm1 = "bbbbb1";
console.log(nam);
console.log(age);
console.log(isStudent);
console.log(c);
console.log(d);
console.log(pi);
console.log(pi1);
console.log(nm);
console.log(nm1);
let num1 = -10;
if (num1 > 0)
    console.log("num1 is positive");
else if (num1 === 0)
    console.log("num1 is 0");
else
    console.log("num1 is negative");
let color = "red";
switch (color) {
    case "green":
        console.log("go");
        break;
    case "yellow":
        console.log("start");
        break;
    case "red":
        console.log("stop");
        break;
    default:
        console.log("Obey traffic rules");
}
for (let i = 0; i < 5; i++) {
    console.log(i);
}
console.log("*******");
let j = 5;
while (j < 10) {
    console.log(j);
    j++;
}
console.log("*******");
let k = 10;
do {
    console.log(k);
    k++;
} while (k < 15);
