const prompt=require("prompt-sync")();
let a=Number(prompt("enter the first number:"));
let b=Number(prompt("enter second number:"));
a=a+b;
b=a-b;
a=a-b;



console.log("swapped number:",a,b);