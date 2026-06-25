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

let coins =
parseInt(
localStorage.getItem(
"coins"
)
) || 0;

let planets =

JSON.parse(
localStorage.getItem(
"discoveredPlanets"
)
) || [];

let missions =

JSON.parse(
localStorage.getItem(
"completedMissions"
)
) || [];

document.getElementById(
"xp"
).innerText =
xp;

document.getElementById(
"level"
).innerText =
level;

document.getElementById(
"coins"
).innerText =
coins;

document.getElementById(
"planets"
).innerText =
planets.length;

document.getElementById(
"missions"
).innerText =
missions.length;
