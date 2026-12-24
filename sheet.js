/* Spreadsheet-style view of the numbers: sheet tabs, column letters, row numbers, sorting, CSV download. */
(()=>{
let tab="cat",sort={cat:[3,-1],all:[3,-1]},data=null;
const money=v=>"₱"+Math.round(v).toLocaleString("en-PH");
function model(){const{L,groups,per,E,payback,round,idx}=data;
 return tab=="cat"
  ?{cols:[["Category"],["Ideas",1],["Middle capital",1,money],["Average profit "+per,1,money],["Top earner"]],rows:groups.map(g=>({v:[g.c,g.n,g.k,round(g.v),g.top.n],n:idx(g.top)}))}
  :{cols:[["Niche"],["Category"],["Capital",1,money],["Profit "+per,1,money],["Payback (working days)",1]],rows:L.map(o=>({v:[o.n,o.c,o.k,E(o),payback(o)],n:idx(o)}))}}
function sorted(m){const[i,d]=sort[tab];return[...m.rows].sort((a,b)=>(typeof a.v[i]=="number"?a.v[i]-b.v[i]:a.v[i].localeCompare(b.v[i]))*d)}
function draw(){const box=document.getElementById("atable"),m=model(),rows=sorted(m),[si,sd]=sort[tab],num=i=>m.cols[i][1]?' class="num"':"";
 box.innerHTML=`<div class="xbar"><div class="xtabs">${[["cat","By category",data.groups.length],["all","All niches",data.L.length]].map(([k,t,n])=>`<button type="button" data-sheet="${k}" aria-pressed="${tab==k}">${t} <small>${n}</small></button>`).join("")}</div><button type="button" class="xcsv" data-csv>⬇ Download for Excel</button></div>
<div class="xgrid"><table class="xl"><thead><tr class="letters"><th></th>${m.cols.map((c,i)=>`<th>${"ABCDE"[i]}</th>`).join("")}</tr><tr class="heads"><th>#</th>${m.cols.map((c,i)=>`<th${num(i)} aria-sort="${i==si?(sd>0?"ascending":"descending"):"none"}"><button type="button" data-sort="${i}">${c[0]} <i>${i==si?(sd>0?"▲":"▼"):"↕"}</i></button></th>`).join("")}</tr></thead>
<tbody>${rows.map((r,k)=>`<tr data-n="${r.n}" tabindex="0"><th>${k+1}</th>${r.v.map((v,i)=>`<td${num(i)}>${m.cols[i][2]?m.cols[i][2](v):v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<div class="xfoot"><span>${rows.length} rows</span><span>Click a column title to sort, or a row to open its plan${tab=="cat"?" (opens the top earner)":""}</span></div>`}
window.sheet=d=>{data=d;draw()};
document.addEventListener("click",e=>{if(!data)return;const s=e.target.closest("[data-sheet]"),h=e.target.closest("[data-sort]");
 if(s){tab=s.dataset.sheet;draw()}
 else if(h){const i=+h.dataset.sort,c=sort[tab];sort[tab]=[i,c[0]==i?-c[1]:(model().cols[i][1]?-1:1)];draw()}
 else if(e.target.closest("[data-csv]")){const m=model(),q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+[m.cols.map(c=>c[0]),...sorted(m).map(r=>r.v)].map(r=>r.map(q).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));a.download=`kita-planner-${tab=="cat"?"categories":"niches"}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.matches(".xl tbody tr"))e.target.click()});
})();
