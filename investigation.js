// Three views of a single fictional payment, all amounts in CHF.
const trail = [
  ["09:14","A","B",12000],
  ["09:21","B","C",9000],
  ["09:38","B","D",3000],
];
let viewIndex = 0;
let caseObserver;
const viewNames = () => tr(["Asset Tracing","Transaction Analysis","Evidence Collection"],
  ["Geldfluss","Transaktionsanalyse","Belegprüfung"]);

function lab() {
  return `<section class="lab" id="case" aria-labelledby="caseTitle">
    <div class="label">${tr("Interactive investigation · Fictional case","Interaktive Analyse · Fiktiver Fall")}</div>
    <h2 tabindex="-1" id="caseTitle">${tr("Follow the <em>money.</em>","Dem Geld <em>auf der Spur.</em>")}</h2>
    <div class="viewChoices" role="group" aria-label="${tr('Investigation views','Ansichten')}">
    ${viewNames().map((name,i)=>`<button onclick="paintLab(${i})" aria-controls="caseView"><small>0${i+1}</small>${name}</button>`).join("")}</div>
    <div id="caseView" aria-live="polite" aria-atomic="true"></div>
  </section>`;
}
function trailArt(i, fmt) {
  const box = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#191c1e" stroke="#525454"/>`;
  const line = (x,y,str,size=17,color="#f7f6f1",anchor="middle") =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${str}</text>`;
  const gold = "#ffb36b", mint = "#8fdbc6", muted = "#b9bfbd";
  const [first,second,last] = trail;
  if (i===0) {
    const node = (x,y,id,n) => box(x-65,y-43,130,86)+line(x,y-10,id,18,muted)+line(x,y+21,fmt(n),24);
    const wire = (path,color,width,delay) =>
      `<path d="${path}" fill="none" stroke="${color}" opacity=".17" stroke-width="${width}"/>
       <path class="pulseWire" style="--delay:${delay}s" d="${path}" fill="none" stroke="${color}" pathLength="100" stroke-width="3"/>`;
    return wire("M141 160H226",gold,24,0)+wire("M356 160C430 160 382 74 467 74",gold,18,1)+
      wire("M356 160C430 160 382 246 467 246",mint,6,1.8)+
      node(76,160,"A",first[3])+node(291,160,"B",first[3])+node(532,74,"C",second[3])+node(532,246,"D",last[3])+
      line(182,140,"→",26,gold)+line(412,58,"75%",20,gold)+line(412,273,"25%",20,mint);
  }
  if (i===1) return trail.map(([time,a,b,value],k)=>{
    const y = 55+k*102;
    return line(10,y,time,21,muted,"start")+line(130,y,a+" → "+b,23,"white","start")+
      line(594,y,fmt(value),25,k===2?mint:gold,"end")+
      `<rect x="10" y="${y+15}" width="584" height="13" rx="3" fill="#313538"/>
      <rect class="volumeBar" style="--delay:${k*.45}s" x="10" y="${y+15}" width="${584*value/first[3]}" height="13" rx="3" fill="${k===2?mint:gold}"/>`;
  }).join("");
  return [tr("Debit","Belastung"),tr("Credit","Gutschrift")].map((name,k)=>{
    const x=10+k*323;
    return box(x,32,260,250)+line(x+130,78,name,22,muted)+
      line(x+130,130,(k?"+ ":"− ")+fmt(second[3]),32)+line(x+130,171,"09:21 UTC",19,muted)+
      `<rect class="matchBand" style="--delay:${k*.6}s" x="${x+24}" y="201" width="212" height="52" rx="4" fill="#285447"/>`+
      line(x+130,235,"TX–0821",24,mint);
  }).join("")+line(302,165,"→",31,gold);
}
function nextCaseView() {
  paintLab((viewIndex+1)%3);
  const tab = $(".viewChoices [aria-pressed=true]");
  tab.focus({ preventScroll: true });
  if (tab.getBoundingClientRect().top < 0) $(".viewChoices").scrollIntoView();
}
function paintLab(i = viewIndex) {
  viewIndex = i;
  const fmt = n => n.toLocaleString(de?"de-CH":"en-US");
  const amount = fmt(trail[0][3]), volume = fmt(trail.reduce((s,row)=>s+row[3],0));
  const [question,answer,legend] = tr([
    ["Where did CHF "+amount+" go?", "Address B received the entire payment, then sent three quarters to C and the rest to D. The two addresses could still belong to one person.", "Amounts transferred · CHF"],
    ["Why does the total double?", "The three transfers add up to CHF "+volume+". Adding every row counts the same money twice, first on arrival at B and again when it leaves.", "Transfer history · UTC / CHF"],
    ["Is this one transfer or two?", "The debit at B and the credit at C share a transaction ID, amount and time. Keep both records as evidence, but count the transfer once.", "B → C · Matched records / CHF"]
  ],[
    ["Wohin gingen CHF "+amount+"?", "Adresse B erhielt den gesamten Betrag. Drei Viertel gingen an C, der Rest an D. Beide Adressen können derselben Person gehören.", "Übertragene Beträge · CHF"],
    ["Warum die doppelte Summe?", "Die drei Buchungen ergeben CHF "+volume+". Wer alle Zeilen addiert, zählt dasselbe Geld zweimal, beim Eingang auf B und beim Weiterleiten.", "Verlauf · UTC / CHF"],
    ["Eine oder zwei Zahlungen?", "Belastung bei B und Gutschrift bei C haben dieselbe Transaktions-ID, Uhrzeit und Höhe. Beide Belege aufbewahren und die Zahlung nur einmal zählen.", "B → C · Belegabgleich / CHF"]
  ])[i];
  document.querySelectorAll(".viewChoices button").forEach((el,k)=>el.setAttribute("aria-pressed",k===i));
  const panel = $("#caseView");
  const description = i===2 ? "B −9,000 → C +9,000 · TX–0821" :
    trail.map(([time,a,b,v])=>time+" UTC "+a+" → "+b+" CHF "+fmt(v)).join(". ");
  panel.innerHTML = `<div class="trailArt"><small>${legend}</small>
    <svg role="img" aria-label="${description}" viewBox="0 0 606 320">${trailArt(i,fmt)}</svg></div>
    <div class="trailText"><small>0${i+1} / 03</small><h3>${question}</h3><p>${answer}</p>
    <button onclick="nextCaseView()">${i===2?tr("Back to start","Zum Anfang"):viewNames()[i+1]} →</button></div>`;
  caseObserver?.disconnect();
  caseObserver = new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting) {
      panel.querySelector(".trailArt").classList.add("running");
      caseObserver.disconnect();
    }
  },{threshold:.25});
  caseObserver.observe(panel.querySelector(".trailArt"));
}
