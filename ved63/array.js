/*
let arr=[1,2,4,5,7]
let arr2=[4,5,6,8]
console.log(arr.sort())
console.log(arr)
//console.log(arr)
//console.log(arr,length)
//arr[0]=9;
//console.log(arr);
console.log(arr.toString());
console.log(arr.join(" and "));
console.log(arr.pop());
console.log(arr)
console.log(arr.push(100));
console.log(arr)
console.log(arr.shift())  //remove first element from array and return it
console.log(arr)

console.log(arr.unshift(2)) //add first element in array 

console.log(arr.concat(arr2))
console.log(arr.splice(1,3));
console.log(arr.slice(2));  // 2nd element se last tak
console.log(arr.slice(1,3)); 
*/

/*let a=[1,93,5,6,88]

a.forEach((value,index,arr)=>{
    console.log(value,index,arr)
})
let obj={
    a:1,
    b:2,
    c:3
}

for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    const element = obj[key];
    console.log(key,element);
}

let arr=[1,2,4,5,7]
for (const element of arr) {
    console.log(element);
}
*/

//map():- create a new array by performing some operation of each array element
 let arr=[1,13,5,7,11];
 /*let newArr=[]
 for(let i=0;i<arr.length;i++){
    const element=arr[i];
    newArr.push(element**2)
 }*/

let newArr=arr.map((e)=>{
    return e**2
})
console.log(newArr);

const greaterThanSeven=(e)=>{
    if(e>7){
        return true
    }
    return false
}
console.log(arr.filter(greaterThanSeven))

let arr2=[1,2,3,4,5,6]
const red=(a,b)=>{
    return a*b;
}
console.log(arr2.reduce(red))


