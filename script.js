let number=document.querySelector("h1");
count=0;
let counting=document.querySelector("button").addEventListener("click",function(){
count+=1;
number.innerText=count;
if (count>=20){
number.style.color="red";

}
});