
const planetsData = {

mercury:{
name:"عطارد",
info:"أقرب كوكب إلى الشمس وأصغر كواكب المجموعة الشمسية."
},

venus:{
name:"الزهرة",
info:"أكثر كواكب المجموعة الشمسية حرارة."
},

earth:{
name:"الأرض",
info:"الكوكب الوحيد المعروف بوجود الحياة عليه."
},

mars:{
name:"المريخ",
info:"يُعرف بالكوكب الأحمر."
},

jupiter:{
name:"المشتري",
info:"أكبر كواكب المجموعة الشمسية."
},

saturn:{
name:"زحل",
info:"يتميز بحلقاته الجميلة."
},

uranus:{
name:"أورانوس",
info:"يدور حول الشمس بشكل مائل جدًا."
},

neptune:{
name:"نبتون",
info:"أبعد كواكب المجموعة الشمسية."
}

};

const cards =
document.querySelectorAll(
".planet-card"
);

const modal =
document.getElementById(
"planetModal"
);

const planetName =
document.getElementById(
"planetName"
);

const planetInfo =
document.getElementById(
"planetInfo"
);

const closeBtn =
document.getElementById(
"closeBtn"
);

const discoverBtn =
document.getElementById(
"discoverBtn"
);

let currentPlanet = "";

/* =========================
   OPEN MODAL
========================= */

cards.forEach(card=>{

card.addEventListener(
"click",
()=>{

currentPlanet =
card.dataset.planet;

planetName.innerText =
planetsData[
currentPlanet
].name;

planetInfo.innerText =
planetsData[
currentPlanet
].info;

modal.style.display =
"block";

});

});

/* =========================
   CLOSE MODAL
========================= */

closeBtn.onclick = ()=>{

modal.style.display =
"none";

};

window.onclick = e=>{

if(
e.target === modal
){

modal.style.display =
"none";

}

};

/* =========================
   XP SYSTEM
========================= */

function addXP(amount){

let xp =
parseInt(
localStorage.getItem(
"xp"
)
) || 0;

let level =
parseInt(
localStorage.getItem(
"level"
)
) || 1;

xp += amount;

if(
xp >= level * 100
){

level++;

alert(
"🎉 لقد وصلت للمستوى "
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

function addCoins(amount){

let coins =
parseInt(
localStorage.getItem(
"coins"
)
) || 0;

coins += amount;

localStorage.setItem(
"coins",
coins
);

}

/* =========================
   DISCOVER PLANET
========================= */

discoverBtn.onclick =
()=>{

let discovered =

JSON.parse(
localStorage.getItem(
"discoveredPlanets"
)
) || [];

if(
!discovered.includes(
currentPlanet
)
){

discovered.push(
currentPlanet
);

localStorage.setItem(
"discoveredPlanets",

JSON.stringify(
discovered
)

);

addXP(25);

addCoins(50);

alert(
"🚀 تم اكتشاف "
+
planetsData[
currentPlanet
].name
);

checkAchievements();

}else{

alert(
"تم اكتشاف هذا الكوكب مسبقًا"
);

}

};

/* =========================
   ACHIEVEMENTS
========================= */

function checkAchievements(){

let discovered =

JSON.parse(
localStorage.getItem(
"discoveredPlanets"
)
) || [];

if(
discovered.length >= 3
){

localStorage.setItem(
"achievement1",
true
);

}

if(
discovered.length >= 8
){

localStorage.setItem(
"achievement2",
true
);

alert(
"🏆 إنجاز جديد: خبير الكواكب"
);

}

}

/* =========================
   PLAYER DATA
========================= */

console.log(

"XP:",

localStorage.getItem(
"xp"
)

);

console.log(

"LEVEL:",

localStorage.getItem(
"level"
)

);

console.log(

"PLANETS:",

localStorage.getItem(
"discoveredPlanets"
)

);
