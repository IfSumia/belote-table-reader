(()=>{
const S={coeur:"♥",carre:"♦",trefle:"♣",pic:"♠"},W=innerWidth,H=innerHeight;
const cls=e=>{let a=[];for(let p=e.parentElement,n=0;p&&n<4;p=p.parentElement,n++)a.push((p.className+"").split(" ").filter(x=>!x.startsWith("data-v")).slice(0,2).join("."));return a.join(" < ")};
const cards=[...document.querySelectorAll('img[src*="carte-"]')].map(i=>{
const m=i.src.match(/carte-(\w+?)-(\w+)\./);if(!m)return null;
const r=i.getBoundingClientRect(),h=!!i.closest(".hand");
const o={c:m[2]+(S[m[1]]||m[1]),x:Math.round((r.x+r.width/2)/W*100),y:Math.round((r.y+r.height/2)/H*100)};
if(h)o.hand=1;else o.seat=cls(i);return o}).filter(Boolean);
const th=[...document.querySelectorAll("th")].find(t=>t.innerText.trim()=="Nous");
const t=th&&th.closest("table");
const score=t?t.innerText.replace(/\s+/g," ").trim():null;
const names=[...document.querySelectorAll(".badge-name")].map(e=>e.innerText.trim());
const tb=document.querySelector(".trump-badge");
const trump=tb?{suit:(tb.querySelector("img")||{}).alt,by:((tb.parentElement.querySelector(".badge-name")||{}).innerText||"").trim()}:null;
const buttons=[...document.querySelectorAll(".hand button")].map(b=>(b.innerText.trim()+" "+(b.querySelector("img")?b.querySelector("img").alt:"")).trim());
const last={cards:[...document.querySelectorAll(".fold-card img")].map(i=>{const p=i.src.split("carte-")[1].split(".")[0].split("-");return p[1]+S[p[0]]}),won:document.querySelector(".wonby")?.innerText};const out=JSON.stringify({last,trump,cards,score,names,buttons});
return out;
})();
