
const missions = [

"استكشف كوكب عطارد",
"استكشف كوكب الزهرة",
"استكشف كوكب الأرض",
"استكشف كوكب المريخ",
"استكشف كوكب المشتري",

"استكشف كوكب زحل",
"استكشف كوكب أورانوس",
"استكشف كوكب نبتون",

"احصل على 100 XP",
"احصل على 200 XP",

"احصل على 500 XP",

"اجمع 100 عملة",
"اجمع 300 عملة",

"أكمل أول اختبار",
"أكمل 5 اختبارات",

"شاهد صفحة المجرات",

"قم بإطلاق صاروخ",

"افتح أول إنجاز",

"اكتشف 3 كواكب",

"اكتشف 8 كواكب"

];

const container =
document.getElementById(
"missionsContainer"
);

let completed =

JSON.parse(
localStorage.getItem(
"completedMissions"
)
) || [];

missions.forEach(

(mission,index)=>{

const div =
document.createElement(
"div"
);

div.className =
"mission";

div.innerHTML =

`
<h3>${mission}</h3>

<button
onclick="completeMission(${index})">

إكمال المهمة

</button>
`;

container.appendChild(
div
);

}

);

function completeMission(id){

if(
!completed.includes(id)
){

completed.push(id);

localStorage.setItem(

"completedMissions",

JSON.stringify(
completed
)

);

addXP(50);

updateProgress();

alert(
"🎯 تم إكمال المهمة"
);

}

}

function addXP(amount){

let xp =

parseInt(
localStorage.getItem(
"xp"
)
) || 0;

xp += amount;

localStorage.setItem(
"xp",
xp
);

}

function updateProgress(){

let percent =

Math.floor(

(
completed.length /
missions.length
) * 100

);

document
.getElementById(
"progressFill"
)
.style.width =
percent + "%";

document
.getElementById(
"progressText"
)
.innerText =
percent + "%";

}

updateProgress();
