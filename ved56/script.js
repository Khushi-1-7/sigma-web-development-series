console.log("hello i am conditional tutorial");
let age = 17;
let grace=2;

console.log(age+grace);
console.log(age-grace);
console.log(age*grace);
console.log(age/grace);
console.log(age**grace);
console.log(age% grace);


if ((age>grace)>18){
    console.log("you can drive");
}
else{
    console.log("you can't drive");
}

// === equal value and data type
// && || !  

//if else ladder (if else if else)

if(age!=18){
    console.log("you can drive");
}
else if(age==0){
    console.log("are you kidding");
}
else{
    console.log("you can't drive")
}

//ternary operator
let m= age>18? (age+2):(age-2);
console.log(m);
