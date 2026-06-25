let coins =
parseInt(
localStorage.getItem(
"coins"
)
) || 0;

document.getElementById(
"coins"
).innerText =
coins;

function buyItem(name,price){

if(coins < price){

alert(
"❌ لا تملك عملات كافية"
);

return;

}

coins -= price;

localStorage.setItem(
"coins",
coins
);

document.getElementById(
"coins"
).innerText =
coins;

let inventory =

JSON.parse(
localStorage.getItem(
"inventory"
)
) || [];

inventory.push(name);

localStorage.setItem(

"inventory",

JSON.stringify(
inventory
)

);

alert(
"✅ تم شراء العنصر"
);

}

