const players = [

{
name:"أنت",
level:
parseInt(
localStorage.getItem("level")
) || 1,

xp:
parseInt(
localStorage.getItem("xp")
) || 0
},

{
name:"Explorer X",
level:8,
xp:950
},

{
name:"Galaxy Hunter",
level:12,
xp:1800
},

{
name:"Space Master",
level:15,
xp:2500
}

];

players.sort(
(a,b)=>b.xp-a.xp
);

const body =
document.getElementById(
"leaderboardBody"
);

players.forEach(
(player,index)=>{

body.innerHTML +=

`
<tr>

<td>
${index+1}
</td>

<td>
${player.name}
</td>

<td>
${player.level}
</td>

<td>
${player.xp}
</td>

</tr>
`;

}
);