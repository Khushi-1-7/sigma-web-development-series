 function business_name(adjective,shop_name,another_word){
    console.log(adjective+shop_name+another_word);
 }

let rand=Math.random(1,3);
let first,second,third;

if(rand<0.33){
    first="Crazy"
}else if(rand>=0.33 && rand<0.66){
    first="Amazing"

}else{
    first="fire";
}

if(rand<0.33){
    second="Engin";
}else if(rand>=0.33 && rand<0.66){
    second="foods"

}else{
    second="Garments";
}

if(rand<0.33){
    third="Bros"
}else if(rand>=0.33 && rand<0.66){
    third="Limited";

}else{
    third="hub";
}
    
 business_name(first,second,third);
 

