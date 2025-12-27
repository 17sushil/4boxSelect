let main =document.createElement("div");
document.body .appendChild(main);
main.classList .add ("main");

let defaultColor="white";
let Colors=["red","blue","green","purple"];

let defaultText="";
let Texts=["Box 1","Box 2","Box 3","Box 4"];

// we have used closure here because the value of i is preserved for each box event listener
// yo bhaneko chai simple k bhanda kheri loop sakki sakyo tara function maa ta i ko value barambaar use hunxa ni ta so i ko value preserve garna closure use gareko ho.

for(let i=0;i<4;i++){
let box=document.createElement("div");
main.appendChild(box);
box.classList.add("box");
box.style.backgroundColor=defaultColor;
box.innerText=defaultText;

box.addEventListener("mouseenter",()=>{
    box.style.backgroundColor=Colors[i];
    box.innerText=Texts[i];
    box.style.boxShadow=`0px 0px 20px ${Colors[i]}`;
})


box.addEventListener("mouseleave",()=>{
    box.style.backgroundColor=defaultColor;
    box.innerText=defaultText;
    box.style.boxShadow=`none`;
})              
}