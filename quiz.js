
const quiz = [

{
q:"ما أكبر كوكب في المجموعة الشمسية؟",
a:[
"الأرض",
"المشتري",
"المريخ",
"زحل"
],
correct:1
},

{
q:"ما الكوكب الأحمر؟",
a:[
"المريخ",
"الزهرة",
"الأرض",
"عطارد"
],
correct:0
},

{
q:"كم عدد كواكب المجموعة الشمسية؟",
a:[
"6",
"7",
"8",
"9"
],
correct:2
},

{
q:"أقرب كوكب للشمس؟",
a:[
"الزهرة",
"عطارد",
"الأرض",
"المريخ"
],
correct:1
},

{
q:"أبعد كوكب عن الشمس؟",
a:[
"المشتري",
"أورانوس",
"نبتون",
"زحل"
],
correct:2
}

];

let current = 0;
let score = 0;

const question =
document.getElementById(
"question"
);

const answers =
document.getElementById(
"answers"
);

const nextBtn =
document.getElementById(
"nextBtn"
);

function loadQuestion(){

const q = quiz[current];

question.innerText =
q.q;

answers.innerHTML = "";

q.a.forEach(
(answer,index)=>{

const btn =
document.createElement(
"button"
);

btn.className =
"answer";

btn.innerText =
answer;

btn.onclick = ()=>{

if(
index === q.correct
){

score++;

}

document
.querySelectorAll(
".answer"
)
.forEach(
b=>b.disabled=true
);

};

answers.appendChild(
btn
);

}
);

}

loadQuestion();

nextBtn.onclick = ()=>{

current++;

if(
current < quiz.length
){

loadQuestion();

}else{

finishQuiz();

}

};

function finishQuiz(){

question.innerHTML =
"انتهى الاختبار 🎉";

answers.innerHTML =
"";

nextBtn.style.display =
"none";

document
.getElementById(
"result"
)
.innerHTML =

`نتيجتك:
${score}
من
${quiz.length}`;

let xp =
parseInt(
localStorage.getItem(
"xp"
)
) || 0;

xp += score * 20;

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

coins += score * 10;

localStorage.setItem(
"coins",
coins
);

}

