let red=document.getElementById("btn1");
let Green=document.getElementById("btn2");
let Purple=document.getElementById("btn3");
let Blue=document.getElementById("btn4");
let Yellow=document.getElementById("btn5");
let text=document.getElementById("text");
let body=document.body;

btn1.onclick=function(){
    body.style.backgroundColor='red';
    text.innerText="this is red background";
};


btn2.onclick=function(){
    body.style.backgroundColor='green';
    text.innerText="this is green background";
};

btn3.onclick=function(){
    body.style.backgroundColor='Purple';
    text.innerText="this is Purple background";
};

btn4.onclick=function(){
    body.style.backgroundColor='Blue';
    text.innerText="this is Blue background";
};

btn5.onclick=function(){
    body.style.backgroundColor='Yellow';
    text.innerText="this is yellow background";
};