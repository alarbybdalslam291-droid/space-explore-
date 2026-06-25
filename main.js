

let progress = 0;

const loader =
document.getElementById("loader");

const progressBar =
document.getElementById("progressBar");

const percent =
document.getElementById("percent");

const loading = setInterval(()=>{

    progress++;

    progressBar.style.width =
    progress + "%";

    percent.innerHTML =
    progress + "%";

    if(progress >= 100){

        clearInterval(loading);

        setTimeout(()=>{

            loader.style.display =
            "none";

        },500);

    }

},20);


/* =========================
   GALAXY BACKGROUND
========================= */

const canvas =
document.getElementById("galaxy");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let stars = [];

for(let i=0;i<1000;i++){

    stars.push({

        x:Math.random()*
        canvas.width,

        y:Math.random()*
        canvas.height,

        size:Math.random()*2,

        speed:
        Math.random()*0.5

    });

}

function animateGalaxy(){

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
        star.size,
        0,
        Math.PI*2
        );

        ctx.fillStyle =
        "white";

        ctx.fill();

        star.y += star.speed;

        if(
        star.y >
        canvas.height
        ){

            star.y = 0;

            star.x =
            Math.random()*
            canvas.width;
        }

    });

    requestAnimationFrame(
    animateGalaxy
    );

}

animateGalaxy();


/* =========================
   WINDOW RESIZE
========================= */

window.addEventListener(
"resize",
()=>{

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

}
);


/* =========================
   XP SYSTEM
========================= */

let xp =
parseInt(
localStorage.getItem("xp")
) || 0;

let level =
parseInt(
localStorage.getItem("level")
) || 1;

function addXP(amount){

    xp += amount;

    if(
    xp >=
    level * 100
    ){

        level++;

        alert(
        "🎉 Level Up! "
        + level
        );

    }

    localStorage.setItem(
    "xp",
    xp
    );

    localStorage.setItem(
    "level",
    level
    );

}


/* =========================
   COINS SYSTEM
========================= */

let coins =
parseInt(
localStorage.getItem(
"coins"
)
) || 0;

function addCoins(amount){

    coins += amount;

    localStorage.setItem(
    "coins",
    coins
    );

}


/* =========================
   DAILY LOGIN BONUS
========================= */

let today =
new Date()
.toDateString();

let lastLogin =
localStorage.getItem(
"lastLogin"
);

if(
lastLogin !== today
){

    addCoins(50);

    addXP(20);

    localStorage.setItem(
    "lastLogin",
    today
    );

}


/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(
".stat-box h2"
);

counters.forEach(counter=>{

    const target =
    parseInt(
    counter.innerText
    );

    let count = 0;

    const update = ()=>{

        count +=
        Math.ceil(
        target / 50
        );

        if(
        count >= target
        ){

            counter.innerText =
            target;

        }else{

            counter.innerText =
            count;

            requestAnimationFrame(
            update
            );

        }

    };

    update();

});


/* =========================
   SCROLL ANIMATION
========================= */

const cards =
document.querySelectorAll(
".card"
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(
entry.isIntersecting
){

entry.target.style.opacity =
"1";

entry.target.style.transform =
"translateY(0)";

}

});

}

);

cards.forEach(card=>{

card.style.opacity =
"0";

card.style.transform =
"translateY(80px)";

card.style.transition =
".8s";

observer.observe(card);

});


/* =========================
   SHOOTING STARS
========================= */

function createMeteor(){

const meteor =
document.createElement("div");

meteor.style.position =
"fixed";

meteor.style.width =
"3px";

meteor.style.height =
"120px";

meteor.style.background =
"white";

meteor.style.top =
Math.random()*300+"px";

meteor.style.left =
window.innerWidth+"px";

meteor.style.transform =
"rotate(45deg)";

meteor.style.boxShadow =
"0 0 20px white";

meteor.style.zIndex =
"-1";

document.body.appendChild(
meteor
);

let pos =
window.innerWidth;

const move =
setInterval(()=>{

pos -= 15;

meteor.style.left =
pos+"px";

if(pos < -300){

clearInterval(move);

meteor.remove();

}

},20);

}

setInterval(
createMeteor,
4000
);
