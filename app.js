const seedMembers = [
{name:"Aarav Menon",role:"FP&A Manager",company:"Northstar Analytics",space:"FP&A",owner:"Priya",nextAction:"Invite to forecast discussion",notes:"Strong budgeting perspective.",joined:"2026-08-10",activities:[
["2026-08-10","Joined community","Onboarding"],["2026-08-12","Posted a question","FP&A"],["2026-08-15","Commented on a peer discussion","Forecasting"]]},
{name:"Meera Iyer",role:"Finance Controller",company:"BluePeak Systems",space:"Controls",owner:"Rahul",nextAction:"Share controls resource",notes:"Interested in close and controls.",joined:"2026-07-20",activities:[
["2026-07-20","Joined community","Onboarding"],["2026-07-24","Commented on a discussion","Controls"],["2026-07-30","Shared a resource","Month-end close"],["2026-08-05","Started a discussion","Controls"],["2026-08-12","Commented on a discussion","Controls"]]},
{name:"Rohan Kapoor",role:"Treasury Lead",company:"Vertex Manufacturing",space:"Treasury",owner:"Anita",nextAction:"Invite to treasury peer discussion",notes:"Cash visibility experience.",joined:"2026-06-18",activities:[
["2026-06-18","Joined community","Onboarding"],["2026-06-22","Commented on a discussion","Cash"],["2026-07-03","Shared a resource","Liquidity"],["2026-07-18","Commented on a discussion","Treasury"],["2026-08-08","Started a discussion","Cash forecasting"],["2026-08-14","Commented on a discussion","Treasury"]]},
{name:"Nisha Rao",role:"Finance Transformation Lead",company:"Orbit Retail",space:"Tools & AI",owner:"Priya",nextAction:"Invite to AI finance discussion",notes:"Finance automation background.",joined:"2026-08-01",activities:[
["2026-08-01","Joined community","Onboarding"],["2026-08-04","Commented on a discussion","Tools & AI"]]},
{name:"Vikram Shah",role:"CFO",company:"Cedar Logistics",space:"Reporting",owner:"Rahul",nextAction:"Ask about reporting best practice",notes:"Senior reporting perspective.",joined:"2026-05-11",activities:[
["2026-05-11","Joined community","Onboarding"],["2026-05-20","Started a discussion","Reporting"],["2026-06-04","Commented on a discussion","Reporting"],["2026-06-20","Shared a resource","Reporting"],["2026-07-02","Commented on a discussion","Close"],["2026-07-20","Started a discussion","Reporting"],["2026-08-10","Commented on a discussion","Reporting"]]},
{name:"Diya Nair",role:"Accounts Receivable Manager",company:"Harbor Foods",space:"Finance Operations",owner:"Anita",nextAction:"Follow up on collections topic",notes:"Collections process experience.",joined:"2026-07-29",activities:[
["2026-07-29","Joined community","Onboarding"],["2026-08-02","Commented on a discussion","Collections"],["2026-08-06","Shared a resource","AR"]]},
{name:"Karthik Rao",role:"Tax Manager",company:"Summit Healthcare",space:"Tax",owner:"Priya",nextAction:"Send tax discussion recap",notes:"Tax operations perspective.",joined:"2026-07-05",activities:[
["2026-07-05","Joined community","Onboarding"],["2026-07-08","Commented on a discussion","Tax"],["2026-07-19","Shared a resource","Tax"]]},
{name:"Sana Khan",role:"Finance Operations Lead",company:"Aster Mobility",space:"Finance Operations",owner:"Rahul",nextAction:"Invite to operations thread",notes:"AP and approvals experience.",joined:"2026-06-30",activities:[
["2026-06-30","Joined community","Onboarding"],["2026-07-04","Commented on a discussion","AP"],["2026-07-10","Commented on a discussion","Approvals"],["2026-07-22","Shared a resource","AP"],["2026-08-03","Started a discussion","Finance Operations"]]},
{name:"Ishaan Verma",role:"FP&A Analyst",company:"Lumen Media",space:"FP&A",owner:"Anita",nextAction:"Check onboarding",notes:"New member.",joined:"2026-08-16",activities:[
["2026-08-16","Joined community","Onboarding"]]},
{name:"Ananya Das",role:"Finance Systems Manager",company:"Nimbus Tech",space:"Tools & AI",owner:"Priya",nextAction:"Share automation discussion",notes:"Finance systems perspective.",joined:"2026-05-22",activities:[
["2026-05-22","Joined community","Onboarding"],["2026-06-02","Commented on a discussion","Automation"],["2026-06-18","Shared a resource","Tools & AI"],["2026-07-05","Started a discussion","Finance systems"],["2026-07-28","Commented on a discussion","AI"]]},
{name:"Aditya Pillai",role:"Cash Manager",company:"GreenGrid Energy",space:"Cash",owner:"Rahul",nextAction:"Ask about cash forecasting",notes:"Cash management experience.",joined:"2026-07-12",activities:[
["2026-07-12","Joined community","Onboarding"],["2026-07-20","Commented on a discussion","Cash"]]},
{name:"Farah Ali",role:"Internal Controls Manager",company:"Crest Bank",space:"Controls",owner:"Anita",nextAction:"Re-engage with controls topic",notes:"No recent activity.",joined:"2026-04-10",activities:[
["2026-04-10","Joined community","Onboarding"],["2026-04-18","Commented on a discussion","Controls"]]},
{name:"Neel Joshi",role:"Finance Director",company:"Maple Consumer",space:"Reporting",owner:"Priya",nextAction:"Invite to reporting roundtable",notes:"Reporting and business partnering.",joined:"2026-05-02",activities:[
["2026-05-02","Joined community","Onboarding"],["2026-05-12","Commented on a discussion","Reporting"],["2026-06-01","Started a discussion","Reporting"],["2026-06-17","Commented on a discussion","Business partnering"],["2026-07-15","Shared a resource","Reporting"]]},
{name:"Pooja Sethi",role:"AP Lead",company:"UrbanBuild",space:"Finance Operations",owner:"Rahul",nextAction:"Check onboarding interest",notes:"New member.",joined:"2026-08-14",activities:[
["2026-08-14","Joined community","Onboarding"],["2026-08-15","Commented on a discussion","AP"]]},
{name:"Kabir Thomas",role:"Finance Manager",company:"Riverstone Services",space:"FP&A",owner:"Anita",nextAction:"Re-engage with budgeting topic",notes:"No activity for several weeks.",joined:"2026-04-25",activities:[
["2026-04-25","Joined community","Onboarding"],["2026-05-03","Commented on a discussion","Budgeting"]]}
];

let members = JSON.parse(localStorage.getItem("fof_members") || "null") || seedMembers;
let currentView = "overview";
let selectedMember = null;

const today = new Date("2026-08-17T12:00:00");

function save(){localStorage.setItem("fof_members",JSON.stringify(members));}
function daysSince(date){return Math.floor((today-new Date(date+"T00:00:00"))/86400000);}
function status(m){
  const joinedDays=daysSince(m.joined), last=m.activities.length?m.activities[m.activities.length-1][0]:m.joined;
  const inactive=daysSince(last), count30=m.activities.filter(a=>daysSince(a[0])<=30).length;
  if(joinedDays<=14 && count30<=2)return "Newly joined";
  if(inactive>=30)return "Dormant";
  if(inactive>=14)return "At risk";
  if(count30>=5)return "Highly active";
  return "Active";
}
function statusClass(s){return s==="Newly joined"?"new":s==="Active"?"active":s==="Highly active"?"highly":s==="At risk"?"risk":"dormant";}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}
function activityScore(m){return Math.min(100,m.activities.filter(a=>daysSince(a[0])<=30).length*15 + (m.activities.some(a=>a[1].includes("Started"))?10:0));}

function render(){
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));
  const app=document.getElementById("app");
  if(currentView==="overview")app.innerHTML=overview();
  else if(currentView==="members")app.innerHTML=membersView();
  else if(currentView==="followups")app.innerHTML=followups();
  else if(currentView==="new")app.innerHTML=listView("Newly joined","Recently joined members");
  else if(currentView==="highly")app.innerHTML=listView("Highly active","Members with strong recent participation");
  else if(currentView==="risk")app.innerHTML=listView("At risk / Dormant","Members needing re-engagement or review");
  else app.innerHTML=help();
}
function overview(){
 const counts={};members.forEach(m=>counts[status(m)]=(counts[status(m)]||0)+1);
 return `<div class="section-head"><div><h2>Community Overview</h2><p class="muted">Activity snapshot as of 17 Aug 2026. All member data is fictional.</p></div></div>
 <div class="grid">
 ${["Newly joined","Active","Highly active","At risk","Dormant"].map(s=>`<div class="stat"><b>${counts[s]||0}</b><span>${s}</span></div>`).join("")}
 </div>
 <div class="two">
  <div class="card"><h3>Recent Activity</h3>${recentEvents()}</div>
  <div class="card"><h3>Follow-up Queue</h3>${followupRows(6)}</div>
 </div>
 <div class="card"><h3>Activity by Community Space</h3>${spaceSummary()}</div>`;
}
function recentEvents(){
 const all=members.flatMap(m=>m.activities.map(a=>({m,a}))).sort((x,y)=>new Date(y.a[0])-new Date(x.a[0])).slice(0,8);
 return `<table><tr><th>Date</th><th>Member</th><th>Activity</th><th>Space</th></tr>${all.map(x=>`<tr><td>${x.a[0]}</td><td><span class="member-link" onclick="showMember('${x.m.name}')">${esc(x.m.name)}</span></td><td>${esc(x.a[1])}</td><td>${esc(x.a[2])}</td></tr>`).join("")}</table>`;
}
function spaceSummary(){
 const map={};members.forEach(m=>m.activities.forEach(a=>map[a[2]]=(map[a[2]]||0)+1));
 return Object.entries(map).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<p><b>${esc(s)}</b> — ${n} activities</p>`).join("");
}
function membersView(){
 return `<div class="section-head"><div><h2>Members</h2><p class="muted">Search, filter, update and inspect member history.</p></div><button class="primary" onclick="openMemberModal()">+ Add Member</button></div>
 <div class="card"><div class="toolbar"><input id="search" placeholder="Search name, role or company..." oninput="renderMemberTable()">
 <select id="filter" onchange="renderMemberTable()"><option>All statuses</option><option>Newly joined</option><option>Active</option><option>Highly active</option><option>At risk</option><option>Dormant</option></select>
 <select id="spaceFilter" onchange="renderMemberTable()"><option>All spaces</option><option>FP&A</option><option>Reporting</option><option>Cash</option><option>Treasury</option><option>Controls</option><option>Tools & AI</option><option>Tax</option><option>Finance Operations</option></select></div>
 <div id="memberTable" style="margin-top:15px"></div></div>`;
}
function renderMemberTable(){
 const q=(document.getElementById("search")?.value||"").toLowerCase(), f=document.getElementById("filter")?.value||"All statuses", sf=document.getElementById("spaceFilter")?.value||"All spaces";
 const arr=members.filter(m=>(!q||[m.name,m.role,m.company].join(" ").toLowerCase().includes(q))&&(f==="All statuses"||status(m)===f)&&(sf==="All spaces"||m.space===sf));
 document.getElementById("memberTable").innerHTML=arr.length?`<table><tr><th>Member</th><th>Role / Company</th><th>Space</th><th>Status</th><th>Score</th><th>Owner</th><th>Next Action</th></tr>${arr.map(m=>`<tr><td><span class="member-link" onclick="showMember('${m.name}')">${esc(m.name)}</span></td><td>${esc(m.role)}<br><span class="muted">${esc(m.company)}</span></td><td>${esc(m.space)}</td><td><span class="badge ${statusClass(status(m))}">${status(m)}</span></td><td class="score">${activityScore(m)}/100</td><td>${esc(m.owner)}</td><td>${esc(m.nextAction||"—")}</td></tr>`).join("")}</table>`:`<div class="empty">No members match the filters.</div>`;
}
function followups(){return `<div class="section-head"><div><h2>Follow-up View</h2><p class="muted">Members whose next action should be reviewed.</p></div></div><div class="card">${followupRows(50)}</div>`;}
function followupRows(limit){
 const arr=members.filter(m=>["At risk","Dormant","Newly joined"].includes(status(m))||m.nextAction).sort((a,b)=>activityScore(a)-activityScore(b)).slice(0,limit);
 if(!arr.length)return `<div class="empty">No follow-ups currently.</div>`;
 return `<table><tr><th>Member</th><th>Status</th><th>Owner</th><th>Next Action</th><th>Last Activity</th></tr>${arr.map(m=>`<tr><td><span class="member-link" onclick="showMember('${m.name}')">${esc(m.name)}</span></td><td><span class="badge ${statusClass(status(m))}">${status(m)}</span></td><td>${esc(m.owner)}</td><td>${esc(m.nextAction||"Review member")}</td><td>${m.activities[m.activities.length-1]?.[0]||m.joined}</td></tr>`).join("")}</table>`;
}
function listView(title,desc){
 const wanted=title==="Newly joined"?"Newly joined":title==="Highly active"?"Highly active":null;
 const arr=wanted?members.filter(m=>status(m)===wanted):members.filter(m=>["At risk","Dormant"].includes(status(m)));
 return `<div class="section-head"><div><h2>${title}</h2><p class="muted">${desc}</p></div></div><div class="card">${arr.length?`<table><tr><th>Member</th><th>Role / Company</th><th>Space</th><th>Status</th><th>Recent Score</th><th>Owner</th><th>Next Action</th></tr>${arr.map(m=>`<tr><td><span class="member-link" onclick="showMember('${m.name}')">${esc(m.name)}</span></td><td>${esc(m.role)}<br><span class="muted">${esc(m.company)}</span></td><td>${esc(m.space)}</td><td><span class="badge ${statusClass(status(m))}">${status(m)}</span></td><td>${activityScore(m)}/100</td><td>${esc(m.owner)}</td><td>${esc(m.nextAction||"Review")}</td></tr>`).join("")}</table>`:`<div class="empty">No members in this view.</div>`}</div>`;
}
function showMember(name){
 selectedMember=members.find(m=>m.name===name); if(!selectedMember)return;
 document.getElementById("modal").classList.remove("hidden");
 document.getElementById("modalTitle").textContent=name;
 document.getElementById("memberForm").innerHTML=`<div class="card" style="margin:0;box-shadow:none"><h3>${esc(selectedMember.role)} · ${esc(selectedMember.company)}</h3>
 <p><span class="badge ${statusClass(status(selectedMember))}">${status(selectedMember)}</span> &nbsp; <b>Activity score: ${activityScore(selectedMember)}/100</b></p>
 <p><b>Primary space:</b> ${esc(selectedMember.space)}<br><b>Owner:</b> ${esc(selectedMember.owner)}<br><b>Next action:</b> ${esc(selectedMember.nextAction||"—")}</p>
 <p>${esc(selectedMember.notes)}</p>
 <h3>Member Activity History</h3><div class="timeline">${selectedMember.activities.slice().reverse().map(a=>`<div class="event"><strong>${esc(a[0])} · ${esc(a[1])}</strong><span>${esc(a[2])}</span></div>`).join("")}</div>
 <div class="ai-box"><h3>AI-assisted action — SIMULATED</h3><p>This demo does not call an AI service. It uses a transparent rule-based suggestion and clearly labels it as simulated.</p><p><b>Suggested next step:</b> ${aiSuggestion(selectedMember)}</p><p><b>Suggested activation message:</b> “Hi ${esc(selectedMember.name)}, we thought the recent ${esc(selectedMember.space)} discussions might be relevant to your work. If useful, we'd be glad to point you to the most relevant peer discussion.”</p><p class="muted">No message is sent automatically. No buying intent is inferred.</p></div>
 <div class="form-actions"><button class="secondary" onclick="closeModal()">Close</button><button class="primary" onclick="editMember('${esc(selectedMember.name)}')">Edit Member</button></div></div>`;
}
function aiSuggestion(m){
 if(status(m)==="Newly joined")return `Welcome and orient the member to ${m.space}; consider a low-pressure invitation to one relevant discussion.`;
 if(["At risk","Dormant"].includes(status(m)))return `Review the last activity in ${m.space} and consider one relevant re-engagement touch.`;
 if(status(m)==="Highly active")return `Consider inviting the member to share a practical perspective in ${m.space} or connect with a peer on a related topic.`;
 return `Consider a relevant ${m.space} discussion or resource based on the member's recorded activity.`;
}
function editMember(name){
 const m=members.find(x=>x.name===name); closeModal(); openMemberModal(m);
}
function openMemberModal(m=null){
 document.getElementById("modal").classList.remove("hidden");document.getElementById("modalTitle").textContent=m?"Edit Member":"Add Member";
 document.getElementById("memberForm").innerHTML=`<input type="hidden" id="memberId" value="${m?esc(m.name):""}">
 <label>Name<input id="name" value="${m?esc(m.name):""}" required></label>
 <label>Role<input id="role" value="${m?esc(m.role):""}" required></label>
 <label>Company<input id="company" value="${m?esc(m.company):""}" required></label>
 <label>Primary Space<select id="space">${["FP&A","Reporting","Cash","Treasury","Controls","Tools & AI","Tax","Finance Operations"].map(x=>`<option ${m&&m.space===x?"selected":""}>${x}</option>`).join("")}</select></label>
 <label>Owner<input id="owner" value="${m?esc(m.owner):""}" required></label>
 <label>Next Action<input id="nextAction" value="${m?esc(m.nextAction):""}"></label>
 <label>Notes<textarea id="notes">${m?esc(m.notes):""}</textarea></label>
 <div class="form-actions"><button type="button" class="secondary" onclick="closeModal()">Cancel</button><button class="primary" type="button" onclick="saveMemberForm()">Save Member</button></div>`;
}
function saveMemberForm(){
 const old=document.getElementById("memberId").value, data={name:document.getElementById("name").value.trim(),role:document.getElementById("role").value.trim(),company:document.getElementById("company").value.trim(),space:document.getElementById("space").value,owner:document.getElementById("owner").value.trim(),nextAction:document.getElementById("nextAction").value.trim(),notes:document.getElementById("notes").value.trim()};
 if(!data.name||!data.role||!data.company||!data.owner){alert("Please fill all required fields.");return}
 if(old){const m=members.find(x=>x.name===old);Object.assign(m,data)}else{data.joined="2026-08-17";data.activities=[["2026-08-17","Joined community","Onboarding"]];members.push(data)}
 save();closeModal();render();toast("Member saved.");
}
function closeModal(){document.getElementById("modal").classList.add("hidden");}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.style.display="block";setTimeout(()=>t.style.display="none",2000);}
function help(){
 return `<div class="section-head"><div><h2>Help & Testing</h2><p class="muted">Implementation notes, activity rules, AI safeguards and QA checklist.</p></div></div>
 <div class="three">
 <div class="card"><h3>Tool Used</h3><p>Plain HTML, CSS and JavaScript. Data is stored in the browser's localStorage, so this is a lightweight static CRM suitable for GitHub Pages, Netlify or Vercel static hosting.</p></div>
 <div class="card"><h3>Activity-State Rules</h3><ul class="list"><li><b>Newly joined:</b> joined within 14 days and has 0–2 activities in the last 30 days.</li><li><b>Active:</b> not at risk/dormant and fewer than 5 recent activities.</li><li><b>Highly active:</b> 5+ activities in the last 30 days.</li><li><b>At risk:</b> no activity for 14–29 days.</li><li><b>Dormant:</b> no activity for 30+ days.</li></ul></div>
 <div class="card"><h3>AI Feature</h3><p><b>SIMULATED.</b> The dashboard produces a rule-based next-step suggestion using recorded activity and the primary community space. It does not call an AI API.</p><p>It never sends messages automatically, invents personalisation, or treats engagement as buying intent.</p></div>
 </div>
 <div class="card"><h3>Commercial-Signal Safeguard</h3><p>Member activity status is calculated only from community activity and recency. Any possible commercial signal is intentionally excluded from the score and would require human review.</p></div>
 <div class="card"><h3>Testing Steps</h3><ol class="list"><li>Open the deployed dashboard.</li><li>Confirm the Overview displays 15 fictional members and activity counts.</li><li>Open Members and search for “Meera”.</li><li>Filter status to “Highly active” and confirm the highly active view contains matching records.</li><li>Open a member and verify activity history and the simulated AI suggestion.</li><li>Click “Add Member”, enter a test member, save, and verify it appears in Members.</li><li>Edit the test member and verify the update persists after refreshing the page.</li><li>Open Follow-up and At Risk / Dormant views and verify next actions are shown.</li><li>Refresh the browser and confirm data persists because localStorage is enabled.</li><li>Confirm that no message is sent automatically and no buying intent appears in activity scoring.</li></ol></div>`;
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{currentView=b.dataset.view;render();}));
render();
