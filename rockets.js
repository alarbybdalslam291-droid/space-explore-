const rocket =
document.getElementById(
"rocket"
);

const fire =
document.getElementById(
"fire"
);

const countdown =
document.getElementById(
"countdown"
);

const btn =
document.getElementById(
"launchBtn"
);

btn.onclick = ()=>{

let count = 10;

btn.disabled = true;

const timer =
setInterval(()=>{

count--;

countdown.innerText =
count;

if(count <= 0){

clearInterval(timer);

launchRocket();

}

},1000);

};

function launchRocket(){

countdown.innerHTML =
"🚀 إطلاق";

rocket.classList.add(
"launching"
);

fire.classList.add(
"fire-on"
);

let xp =
parseInt(
localStorage.getItem(
"xp"
)
) || 0;

xp += 100;

localStorage.setItem(
"xp",
xp
);

let coins =
parseInt(
localStorage.getItem(
"coins"
)
) || 0;

coins += 50;

localStorage.setItem(
"coins",
coins
);

setTimeout(()=>{

alert(
"🎉 تم الإطلاق بنجاح"
);

},8000);

}

