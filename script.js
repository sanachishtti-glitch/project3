
// project 3; 

let  input3 = document.getElementById("input3");
let button3 = document.getElementById("button3");
let text3 = document.getElementById("text3");


// window.onload();
let count1=0
let result3 = Math.floor(Math.random()*10)+1;


function add1(){

    let ans3 = document.getElementById("input3").value;


if(ans3 == result3){

setTimeout(()=>{
location.reload();

},2000);
count1++;
text3.innerText=`hi this is correct ${count1}🎉`;
text3.style.background="rgba(82, 82, 172, 1)"
count1=0;


}else if(ans3 > result3){
count1++;
 text3.innerText=`you high ${count1}❌`;
 text3.style.background="rgba(215, 145, 69, 1)"
}else{
    count1++;
    text3.innerText=`lowwwwwwwwww${count1}❌`;
    text3.style.background="yellow"
}

}


input3.addEventListener("keypress",(e)=>{

if(e.key === "Enter"){

    add1();
}

})

