const fallback = {
  season: "2026-27",
  averages: { points: 22.2, rebounds: 8.8, assists: 7.4 },
  games: [
    {date:"18 déc. 2026", opponent:"@ MEM", result:"W 131–104", minutes:"34", points:25, rebounds:5, assists:7, fg:"58,8%"},
    {date:"16 déc. 2026", opponent:"vs MIL", result:"W 122–111", minutes:"26", points:15, rebounds:6, assists:5, fg:"66,7%"},
    {date:"13 déc. 2026", opponent:"@ CHI", result:"L", minutes:"33", points:18, rebounds:8, assists:11, fg:"60,0%"},
    {date:"10 déc. 2026", opponent:"@ LAC", result:"W", minutes:"33", points:21, rebounds:10, assists:11, fg:"61,5%"},
    {date:"06 déc. 2026", opponent:"vs PHX", result:"W", minutes:"37", points:35, rebounds:12, assists:8, fg:"60,0%"}
  ]
};
function render(data, live=false) {
  const a=data.averages || fallback.averages;
  document.querySelector("#pts").textContent=Number(a.points).toFixed(1);
  document.querySelector("#reb").textContent=Number(a.rebounds).toFixed(1);
  document.querySelector("#ast").textContent=Number(a.assists).toFixed(1);
  const games=data.games || fallback.games;
  document.querySelector("#gameRows").innerHTML=games.slice(0,5).map(g=>{
    const won=String(g.result||"").startsWith("W");
    return `<tr><td>${g.date}</td><td><b>${g.opponent}</b></td><td class="${won?'win':'loss'}">${g.result}</td><td>${g.minutes}</td><td><b>${g.points}</b></td><td>${g.rebounds}</td><td>${g.assists}</td><td>${g.fg}</td></tr>`;
  }).join("");
  document.querySelector("#status").textContent=live?"DONNÉES ACTUALISÉES VIA API":"DONNÉES DE RÉFÉRENCE";
}
render(fallback);
document.querySelector("#refresh").addEventListener("click", async()=>{
  const btn=document.querySelector("#refresh"), status=document.querySelector("#status");
  btn.disabled=true;btn.textContent="CHARGEMENT…";status.textContent="TENTATIVE DE MISE À JOUR";
  try{
    const r=await fetch("/api/player");
    if(!r.ok) throw new Error("API indisponible");
    const data=await r.json();
    if(!data.averages || !data.games) throw new Error("Données incomplètes");
    render(data,true);
  }catch(e){status.textContent="API NON CONFIGURÉE — DONNÉES DE RÉFÉRENCE CONSERVÉES";}
  finally{btn.disabled=false;btn.textContent="↻ ACTUALISER";}
});