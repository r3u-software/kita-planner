/* 30-day plan for a General admin VA: [week title, goal, [[task, done when]]] ; one entry per day */
window.VA30=[
["Week 1: set up and learn","You can do the four core tasks without help.",[
["Check laptop, internet, headset and a backup connection","Speed test saved and backup tested"],
["Create a professional email, Google account and 2-step login","All accounts secured"],
["Practise Gmail: labels, filters, templates","10 filters and 5 reply templates made"],
["Practise Google Calendar: invites, time zones, booking links","A sample week scheduled in two time zones"],
["Practise Docs and Sheets: formatting, sorting, simple formulas","A clean contact tracker with 30 made-up rows"],
["Learn one task tool (Trello or Asana) and one chat tool (Slack)","A sample project board"],
["Test your typing and written English; rest","Scores written down"]]],
["Week 2: portfolio and profiles","A stranger can see what you do in one minute.",[
["Choose your services: inbox, calendar, data entry, research","One sentence: who you help and how"],
["Sample 1: inbox sorting system with made-up emails","One-page before and after"],
["Sample 2: calendar and travel itinerary","A 3-day itinerary PDF"],
["Sample 3: research sheet of 20 suppliers from public information","Sheet with links and notes"],
["Write a one-page resume with only true experience","Resume proofread by a friend"],
["Create profiles on OnlineJobs.ph, LinkedIn and Upwork","Photo, headline and samples uploaded"],
["Record a 1-minute introduction video; rest","Video linked on your profiles"]]],
["Week 3: apply every day","35 good applications sent.",[
["Write a short application template you can personalise","Template under 150 words"],
["Apply to 5 openings; log each in a tracker","5 rows logged"],
["Apply to 5; answer every screening question exactly","10 total"],
["Apply to 5; message 3 people you know about your service","15 total"],
["Apply to 5; follow up on day-9 applications","20 total"],
["Apply to 10; improve the weakest part of your profile","30 total"],
["Apply to 5; review which applications got replies","35 total and one change noted"]]],
["Week 4: interview and get hired","A paid trial agreed, or a clear fix for why not yet.",[
["Prepare answers: about you, tools, schedule, rate","Answers practised aloud"],
["Mock interview on video with a friend","Feedback written"],
["Apply to 5; practise a timed trial task","Task finished within the time limit"],
["Set your rate and the lowest you will accept","Two numbers written down"],
["Apply to 5; follow up with interested clients","Follow-ups sent"],
["Prepare a simple written agreement: tasks, hours, pay date, payment method","Draft ready"],
["Apply to 5; set up your payment account","Account verified"]]],
["Days 29 and 30: start and review","A routine you can keep.",[
["If hired: confirm daily report and tools. If not: apply to 10 more","Report template ready or 10 sent"],
["Count applications, replies, interviews and offers; plan month 2","One page with next month's targets"]]]
];
window.VA30NOTE="Time needed: 2 to 4 hours a day. Being hired within 30 days is possible but not guaranteed; many people take 1 to 3 months. Never pay a fee to apply, never send money for equipment, and never share passwords or one-time codes.";
window.LINKS=o=>{const e=encodeURIComponent,q=o.n.replace(/ VA$/," virtual assistant").replace(/\s*\(.*?\)/g,"");
 const online=o.pay||o.c=="Online and digital"||o.c=="Digital products";
 if(online)return[["LinkedIn jobs","https://www.linkedin.com/jobs/search/?keywords="+e(q)+"&location=Philippines"],["Upwork","https://www.upwork.com/nx/search/jobs/?q="+e(q)],["OnlineJobs.ph","https://www.onlinejobs.ph/jobseekers/jobsearch?jobkeyword="+e(q)],["Indeed PH","https://ph.indeed.com/jobs?q="+e(q)]];
 const L=[["Find suppliers","https://www.google.com/search?q="+e(q+" supplier Philippines price")],["Watch how-to","https://www.youtube.com/results?search_query="+e(q+" business Philippines")],["Register a name (DTI)","https://bnrs.dti.gov.ph/"]];
 if(o.c=="Farming"||o.c=="Farm and craft")L.push(["Department of Agriculture","https://www.da.gov.ph/"]);
 if(/DIY|Food/.test(o.c))L.push(["FDA Philippines","https://www.fda.gov.ph/"]);
 if(o.c=="Services")L.push(["TESDA courses","https://www.tesda.gov.ph/"],["LinkedIn jobs","https://www.linkedin.com/jobs/search/?keywords="+e(q)+"&location=Philippines"]);
 return L};
