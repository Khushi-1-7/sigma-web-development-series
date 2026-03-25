console.log("I am a tutorial on loops");
let a=1;
for(a=1;a<6;a++){
    console.log(a);
}

let obj={
    name:"harry",
    role:"programmer",
    company:"Codewithharry AI"
}

//for in loop
for (const key in obj){
    const element = obj[key];
    console.log(element);
}

//for of loop
for (const i of "mahira") {
    console.log(i)
    
}

//while loop
let i=1;
while(i<6){
    console.log(i)
    i++;
}

//do while loop
let i=1;
do {
    console.log("hello world")
    i++;
} while (i<6);

