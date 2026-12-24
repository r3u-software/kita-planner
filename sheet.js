/* Spreadsheet-style list of every niche: column letters, row numbers, click a title to sort. */
(()=>{
let sort=[3,-1],data=null;
const money=v=>"₱"+Math.round(v).toLocaleString("en-PH");
const cols=()=>[["Niche"],["Category"],["Capital",1,money],["Profit "+data.per,1,money],["Payback (working days)",1]];
function draw(){const{L,E,payback,idx}=data,c=cols(),[si,sd]=sort,num=i=>c[i][1]?' class="num"':"";
 const rows=L.map(o=>({v:[o.n,o.c,o.k,E(o),payback(o)],n:idx(o)})).sort((a,b)=>(c[si][1]?a.v[si]-b.v[si]:a.v[si].localeCompare(b.v[si]))*sd);
 document.getElementById("atable").innerHTML=`<div class="xgrid"><table class="xl"><thead><tr class="letters"><th></th>${c.map((x,i)=>`<th>${"ABCDE"[i]}</th>`).join("")}</tr><tr class="heads"><th>#</th>${c.map((x,i)=>`<th${num(i)} aria-sort="${i==si?(sd>0?"ascending":"descending"):"none"}"><button type="button" data-sort="${i}">${x[0]} <i>${i==si?(sd>0?"▲":"▼"):"↕"}</i></button></th>`).join("")}</tr></thead>
<tbody>${rows.map((r,k)=>`<tr data-n="${r.n}" tabindex="0"><th>${k+1}</th>${r.v.map((v,i)=>`<td${num(i)}>${c[i][2]?c[i][2](v):v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<div class="xfoot"><span>${rows.length} niches</span><span>Click a column title to sort, or a row to open its plan</span></div>`}
window.sheet=d=>{data=d;draw()};
document.addEventListener("click",e=>{const h=e.target.closest("[data-sort]");if(!h||!data)return;const i=+h.dataset.sort;sort=[i,sort[0]==i?-sort[1]:(cols()[i][1]?-1:1)];draw()});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.matches(".xl tbody tr"))e.target.click()});
})();
