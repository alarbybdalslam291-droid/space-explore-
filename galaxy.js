
const canvas =
document.getElementById(
"galaxyCanvas"
);

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const stars = [];

for(let i=0;i<300;i++){

stars.push({

x:
Math.random()*
canvas.width,

y:
Math.random()*
canvas.height,

radius:
Math.random()*3,

name:
"Star " + i

});

}

function draw(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(

star.x,
star.y,
star.radius,

0,
Math.PI*2

);

ctx.fillStyle =
"white";

ctx.fill();

});

requestAnimationFrame(
draw
);

}

draw();

canvas.addEventListener(
"click",
e=>{

const x =
e.clientX;

const y =
e.clientY;

stars.forEach(star=>{

const distance =

Math.sqrt(

(star.x-x)**2 +

(star.y-y)**2

);

if(distance < 10){

document
.getElementById(
"starInfo"
)
.innerHTML =

`
⭐ ${star.name}

<br>

الموقع:
${Math.floor(star.x)}
,
${Math.floor(star.y)}

`;

rewardPlayer();

}

});

}
);

function rewardPlayer(){

let xp =

parseInt(
localStorage.getItem(
"xp"
)
) || 0;

xp += 5;

localStorage.setItem(
"xp",
xp
);

}

