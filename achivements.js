
const achievements = [

{
title:"🚀 أول خطوة",
description:"احصل على أول 100 XP",
check:()=>{

let xp =
parseInt(
localStorage.getItem("xp")
) || 0;

return xp >= 100;

}
},

{
title:"🪐 مستكشف الكواكب",
description:"اكتشف 3 كواكب",
check:()=>{

let planets =

JSON.parse(
localStorage.getItem(
"discoveredPlanets"
)
) || [];

return planets.length >= 3;

}
},

{
title:"🌍 خبير المجموعة الشمسية",
description:"اكتشف 8 كواكب",
check:()=>{

let planets =

JSON.parse(
localStorage.getItem(
"discoveredPlanets"
)
) || [];

return planets.length >= 8;

}
},

{
title:"🎯 محب المهام",
description:"أكمل 5 مهام",

check:()=>{

let missions =

JSON.parse(
localStorage.getItem(
"completedMissions"
)
) || [];

return missions.length >= 5;

}
},

{
title:"🏆 قائد فضائي",
description:"الوصول للمستوى 5",

check:()=>{

let level =
parseInt(
localStorage.getItem(
"level"
)
) || 1;

return level >= 5;

}
}

];

const container =
document.getElementById(
"achievementsContainer"
);

achievements.forEach(item=>{

const unlocked =
item.check();

const div =
document.createElement("div");

div.className =
unlocked
?
"achievement"
:
"achievement locked";

div.innerHTML =

`
<h2>
${item.title}
</h2>

<p>
${item.description}
</p>

<h3>
${unlocked ? "✅ مفتوح" : "🔒 مقفل"}
</h3>
`;

container.appendChild(div);

});

