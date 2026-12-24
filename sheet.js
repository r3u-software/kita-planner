/* Table of every niche: numbered rows, click a column title to sort. */
(()=>{
let sort=[3,-1],data=null;
const money=v=>"₱"+Math.round(v).toLocaleString("en-PH");
const cols=()=>[["Niche"],["Category"],["Capital",1,money],["Profit "+data.per,1,money],["Payback",1]];
function draw(){const{L,E,payback,idx}=data,c=cols(),[si,sd]=sort,num=i=>c[i][1]?' class="num"':"";
 const rows=L.map(o=>({v:[o.n,o.c,o.k,E(o),payback(o)],n:idx(o)})).sort((a,b)=>(c[si][1]?a.v[si]-b.v[si]:a.v[si].localeCompare(b.v[si]))*sd);
 document.getElementById("atable").innerHTML=`<div class="xgrid"><table class="xl"><thead><tr class="heads"><th>#</th>${c.map((x,i)=>`<th${num(i)} aria-sort="${i==si?(sd>0?"ascending":"descending"):"none"}"><button type="button" data-sort="${i}">${x[0]} <i>${i==si?(sd>0?"▲":"▼"):"↕"}</i></button></th>`).join("")}</tr></thead>
<tbody>${rows.map((r,k)=>`<tr data-n="${r.n}" tabindex="0"><th><span>${k+1}</span></th><td class="name">${r.v[0]}</td><td><span class="pill">${r.v[1]}</span></td><td class="num">${money(r.v[2])}</td><td class="num gain">${money(r.v[3])}</td><td class="num">${r.v[4]} <small>days</small></td></tr>`).join("")}</tbody></table></div>
<div class="xfoot"><span>${rows.length} niches</span><span>Click a column title to sort, or a row to open its plan</span></div>`}
window.sheet=d=>{data=d;draw()};
document.addEventListener("click",e=>{const h=e.target.closest("[data-sort]");if(!h||!data)return;const i=+h.dataset.sort;sort=[i,sort[0]==i?-sort[1]:(cols()[i][1]?-1:1)];draw()});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.matches(".xl tbody tr"))e.target.click()});
})();
