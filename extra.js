/* Planning layer: permits, slow start, risk, longer step lists. All figures are rough estimates. */
window.RAMP=[.35,.6,.85];
window.PERMITS=o=>{const online=o.pay||["Online and digital","Digital products"].includes(o.c);
 if(online)return[["BIR registration papers, books and invoices (self-employed)",500,1500]];
 const L=[["DTI business name",230,2030],["Barangay clearance",200,1000],["Mayor's or business permit",1000,5000],["BIR books and invoices",500,1500]];
 if(/food|Seasonal|Tourism/i.test(o.c))L.push(["Health card and sanitary permit",500,1500]);
 if(/DIY cleaning|DIY food/.test(o.c))L.push(["FDA Philippines licence or product registration",1000,8000]);
 if(o.c=="Transport and delivery")L.push(["Vehicle franchise, registration and insurance",3000,15000]);
 return L};
window.PERMIT_MID=o=>Math.round(PERMITS(o).reduce((t,[,a,b])=>t+(a+b)/2,0)/100)*100;
window.RISK=o=>{let r=2;if(o.k>30000)r++;if(o.k>100000)r++;if(o.k<=5000)r--;
 if(/Farming|Food|Seasonal|Transport/.test(o.c))r++;
 if(/spoil|disease|theft|danger|risk|unstable|irregular|slow|months/i.test(o.con))r++;
 return Math.max(1,Math.min(5,r))};
window.RISKNAME=["","Very low","Low","Medium","High","Very high"];
const WRONG={"Food":["Food spoils or does not sell","Cook less, take pre-orders, and track leftovers daily"],"DIY food products":["A batch spoils or a buyer gets sick","Keep tools clean, label dates and test shelf life"],"DIY cleaning products":["A wrong mix irritates skin or damages items","Follow the supplier formula and test small"],"Farming":["Pests, disease or bad weather takes the harvest","Start small, plant in batches, keep extra cash"],"Retail":["Money gets stuck in unsold stock","Buy small, restock only what sold"],"Services":["A job goes wrong or a client will not pay","Agree on price in writing and take a deposit"],"Virtual assistant":["No client yet, or a fake job offer","Apply daily; never pay a fee or share codes"],"Freelance skills":["A client disappears without paying","Take a deposit and send previews only"],"Transport and delivery":["Accident or vehicle breakdown","Insure, maintain, and set aside repair money"],"Rentals and property":["Damage, theft or late payment","Deposit, ID check and written terms"]};
window.WRONGS=o=>[WRONG[o.c]||["Sales are slower than expected","Test demand before buying and keep spending low"],[o.con,"Decide in advance what you will do if this happens"],["The first 3 months earn much less","Keep at least one month of expenses aside"]];
/* step ids 0-4 are the niche's own steps, so earlier ticks stay on the same items */
window.PHASES=o=>{const online=o.pay||["Online and digital","Digital products"].includes(o.c),own=o.s.map((t,i)=>[i,t]);
 return[["1. Check before you spend",[[5,online?"Read 10 job posts for this role and list the skills asked":"Ask 10 possible buyers what they buy now and what they pay"],[6,online?"Compare 5 profiles or portfolios doing the same work":"Visit 3 competitors and note price, hours and weak points"],[7,"Write your budget: capital, permits and one month of expenses"]]],
 ["2. Set up",[...own.slice(0,2),[8,online?"Register with BIR once you start earning":"Get your DTI name, barangay clearance and permits"]]],
 ["3. Launch",own.slice(2)],
 ["4. First 90 days",[[9,"Month 1: record every peso in and out, every day"],[10,"Month 2: keep what sells, drop what does not, adjust the price"],[11,"Month 3: check if monthly profit covers your costs; decide to continue, change or stop"]]],
 ["5. Grow",[[12,"Set aside at least 40% of profit for restock, repairs and growth"],[13,"Add one product, service or client only when the first one is steady"]]]]};
