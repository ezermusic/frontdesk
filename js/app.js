
const K="adom-front-desk-v1",$=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
const dstr=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const dayOff=n=>{const d=new Date();d.setDate(d.getDate()+n);return dstr(d)},todayS=()=>dayOff(0);
const nowT=()=>{const d=new Date();return pad(d.getHours())+":"+pad(d.getMinutes())};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mins=t=>{if(!t)return null;const[a,b]=t.split(":");return+a*60+ +b},nowM=()=>mins(nowT()),dur=(a,b)=>a&&b?mins(b)-mins(a):null;
const ok=x=>x!=null&&x>=0,avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null,fm=n=>n==null?"–":n+" min";
const PERMS={view_overview:"View Today dashboard",view_reception:"View reception log",add_visitor:"Register visitors",edit_visitor:"Edit visitors and times",delete_visitor:"Remove visitors",checkin_visitor:"Check in, send in, check out",ping_host:"Notify hosts",view_reports:"View reports",export_reports:"Export reports",manage_hosts:"Manage hosts",view_hostdesk:"Use own host desk",view_all_hosts:"See every host’s desk",view_notifications:"Receive notifications",view_tasks:"View tasks",manage_tasks:"Manage tasks",view_messages:"View messages",manage_messages:"Manage messages",view_schedule:"View schedule",manage_schedule:"Manage schedule",manage_access:"Manage users and permissions",view_messenger:"Use messenger",send_visitor_messages:"Message visitors by SMS or email"};
const ALL=Object.keys(PERMS),RN={admin:"Administrator",receptionist:"Receptionist",assistant:"Executive assistant",host:"Host"};
const PG={overview:["Today","view_overview"],reception:["Reception","view_reception"],hostdesk:["Host desk","view_hostdesk"],notifications:["Notifications","view_notifications"],reports:["Reports","view_reports"],hosts:["Hosts","manage_hosts"],tasks:["Tasks","view_tasks"],messages:["Messages","view_messages"],messenger:["Messenger","view_messenger"],schedule:["Schedule","view_schedule"],access:["Access","manage_access"]};
function seed(){const t=todayS(),at=m=>{const n=Math.min(1439,Math.max(0,nowM()+m));return pad(Math.floor(n/60))+":"+pad(n%60)},add=(tm,m)=>{const n=mins(tm)+m;return pad(Math.floor(n/60)%24)+":"+pad(n%60)};
const V=o=>({id:uid(),log:[],vip:false,co:"",ph:"",em:"",purpose:"",date:t,...o});
const hist=[[1,"Esi Ankomah","Fidelity Bank Ghana","Treasury services briefing","h2","09:30",6,38,"+233 24 551 2090"],[1,"Ibrahim Mahama","Tamale Agro Partners","Shea butter export terms","h1","11:00",12,55,"+233 20 744 3011"],[2,"Dr. Ama Serwaa Boakye","University of Ghana Business School","Internship partnership","h4","14:00",4,30,"+233 54 318 6620"],[2,"Nii Armah Quaye","Ghana Ports and Harbours Authority","Tema clearance schedule","h4","10:15",9,42,"+233 27 902 4478"],[3,"Gifty Opoku","MTN Ghana","Enterprise connectivity renewal","h3","15:00",3,25,"+233 24 660 1175"],[3,"Emmanuel Sackey","GRA Large Taxpayer Office","VAT compliance review","h2","09:00",15,60,"+233 26 335 9081"],[4,"Rashida Alhassan","Cal Bank","Credit line renewal","h2","13:30",7,35,"+233 50 227 8843"],[5,"Yvonne Lartey","Kumasi Cocoa Cooperative","Supply agreement","h1","10:00",18,48,"+233 55 189 4402"],[5,"Kojo Essien","Takoradi Marine Services","Warehouse lease","h3","12:00",5,28,"+233 24 833 7716"]].map(([d,name,co,purpose,hostId,time,w,m,ph])=>V({name,co,purpose,hostId,ph,date:dayOff(-d),time,st:"left",inn:add(time,-3),mt:add(time,w-3),out:add(time,w+m-3)}));
return{me:null,
hosts:[{id:"h1",name:"Dr. Kwabena Osei-Bonsu",title:"Chief Executive Officer",dept:"Executive"},{id:"h2",name:"Efua Mensah-Quartey",title:"Chief Financial Officer",dept:"Finance"},{id:"h3",name:"Yaw Darko",title:"Head of Legal & Compliance",dept:"Legal"},{id:"h4",name:"Adwoa Sarpong",title:"Chief Operating Officer",dept:"Operations"}],
users:[{id:"u1",name:"Selasi Agbeko",un:"selasi",pw0:"Admin@2026",role:"admin"},{id:"u2",name:"Akua Boadu",un:"akua",pw0:"Reception@2026",role:"receptionist"},{id:"u3",name:"Naa Adjeley Lamptey",un:"naa",pw0:"Assist@2026",role:"assistant"},{id:"u4",name:"Dr. Kwabena Osei-Bonsu",un:"kwabena",pw0:"CEO@2026",role:"host",hostId:"h1"},{id:"u5",name:"Efua Mensah-Quartey",un:"efua",pw0:"CFO@2026",role:"host",hostId:"h2"},{id:"u6",name:"Yaw Darko",un:"yaw",pw0:"Legal@2026",role:"host",hostId:"h3"},{id:"u7",name:"Adwoa Sarpong",un:"adwoa",pw0:"COO@2026",role:"host",hostId:"h4"}],
roles:{admin:ALL.slice(),receptionist:["view_overview","view_reception","add_visitor","edit_visitor","checkin_visitor","ping_host","view_reports","view_messages","manage_messages","view_schedule"],assistant:ALL.filter(p=>!["manage_access","delete_visitor"].includes(p)),host:["view_hostdesk","view_notifications","checkin_visitor","view_schedule"]},
visitors:hist.concat([
V({name:"Nana Yaa Frimpong",co:"Ecobank Ghana",ph:"+233 24 412 7788",em:"nana.frimpong@ecobank-gh.example",purpose:"Corporate facility review",hostId:"h2",time:at(-12),st:"arrived",inn:at(-6)}),
V({name:"Kwame Boateng",co:"Ghana Standards Authority",ph:"+233 20 118 5530",em:"k.boateng@gsa-gh.example",purpose:"Product certification audit",hostId:"h4",time:at(-30),st:"meeting",inn:at(-28),mt:at(-20)}),
V({name:"Alhaji Mohammed Issah",co:"Tamale Agro Partners",ph:"+233 24 905 3321",em:"m.issah@tamaleagro.example",purpose:"Shea export agreement",hostId:"h1",vip:true,time:at(35),st:"expected"}),
V({name:"Selorm Agbenyega",co:"Volta Logistics, Tema",ph:"+233 27 440 2186",purpose:"Haulage contract terms",hostId:"h3",time:at(60),st:"expected"}),
V({name:"Comfort Ayensu",co:"Kumasi Cocoa Cooperative",ph:"+233 55 672 0914",purpose:"Season supply planning",hostId:"h1",time:at(95),st:"expected"}),
V({name:"Prince Ofori",co:"DHL Express Ghana",ph:"+233 30 277 0011",purpose:"Signed courier delivery",hostId:"h4",time:at(-150),st:"left",inn:at(-150),mt:at(-148),out:at(-140)})]),
tasks:[{id:uid(),title:"Book Accra–Kumasi flights for Thursday’s board visit",cat:"Travel",pri:"high",due:t,done:false},{id:uid(),title:"Approve GH₵ 48,000 supplier payment batch",cat:"Finance",pri:"urgent",due:t,done:false},{id:uid(),title:"Confirm Tema port clearance documents with Nii Armah",cat:"Admin",pri:"high",due:dayOff(1),done:false},{id:uid(),title:"Renew DVLA road-worthy and insurance for the CEO vehicle",cat:"Personal",pri:"normal",due:dayOff(3),done:false},{id:uid(),title:"Order waakye and jollof lunch for the 12-person delegation",cat:"Meetings",pri:"normal",due:t,done:false},{id:uid(),title:"Print briefing pack for the ECOWAS trade forum",cat:"Meetings",pri:"low",due:dayOff(-1),done:false}],
messages:[{id:uid(),from:"Mr. Seth Quaye, GRA",body:"Needs the signed VAT return copy before 3 pm.",ph:"+233 26 118 0450",urg:"urgent",at:at(-45),ret:false},{id:uid(),from:"Madam Beatrice Nkrumah, Ghana Chamber of Commerce",body:"Please confirm attendance at Friday’s business luncheon at Labadi.",ph:"+233 30 266 4410",urg:"normal",at:at(-90),ret:false},{id:uid(),from:"Rev. Samuel Ankrah",body:"Requests a short meeting about the church building fund appeal.",ph:"+233 24 770 1129",urg:"low",at:at(-200),ret:false}],
events:[{id:uid(),time:"08:30",title:"Management meeting",loc:"Boardroom, Airport City",note:"Agenda circulated; tea and pastries",date:t},{id:uid(),time:"11:00",title:"Call with Ecobank relationship manager",loc:"CEO office",note:"Dial +233 30 268 1167",date:t},{id:uid(),time:"13:00",title:"Lunch with Chamber of Mines delegation",loc:"Labadi Beach Hotel",note:"Driver on standby at 12:15",date:t},{id:uid(),time:"16:30",title:"Tamale shea export pipeline review",loc:"Boardroom",note:"Bring the contract file",date:t}],
notes:[{id:uid(),hostId:"h2",text:"Nana Yaa Frimpong (Ecobank Ghana) has arrived for: Corporate facility review.",kind:"arrival",ts:at(-6),date:t,read:false},{id:uid(),hostId:"h1",text:"Alhaji Mohammed Issah (VIP) is expected today for the shea export agreement.",kind:"vip",ts:"07:45",date:t,read:false}]}}
function load(){try{const r=localStorage.getItem(K);if(r)return JSON.parse(r)}catch(e){}return seed()}
const TPL=[["Host is ready","Hello {name}, {host} is ready to see you. Please come to reception."],["Running late","Hello {name}, {host} is running about 15 minutes behind. Thank you for your patience."],["Visit reminder","Hello {name}, a reminder of your visit with {host} today at {time}. Please bring photo ID."],["Thank you","Hello {name}, thank you for visiting today. Let us know if we can help further."]];
function migrate(s){if(!s.v3){s.v3=1;s.chat=s.chat||[];const a=(r,p)=>{if(s.roles[r]&&!s.roles[r].includes(p))s.roles[r].push(p)};["view_messenger","send_visitor_messages"].forEach(p=>{a("admin",p);a("assistant",p);a("receptionist",p)});a("host","view_messenger")}return s}
function sigHtml(){const v=S.visitors.find(x=>x.id===sig.id),i=sig.to==="arrived";
 return `<div class="dlg" role="dialog" aria-modal="true"><div><h2>${i?"Sign to enter":"Sign to exit"}</h2><div class="s">${esc(v.name)} · host ${esc(hn(v.hostId))} · ${nowT()}</div><canvas id="pad" width="440" height="150" aria-label="Signature pad"></canvas>${i?'<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="agree" style="width:auto">I agree to the visitor safety and confidentiality policy.</label>':'<div class="s">By signing I confirm I am leaving the premises.</div>'}<div class="err" id="serr"></div><div class="acts" style="justify-content:flex-start"><button class="btn" id="sok">Confirm</button><button class="btn ghost" id="sclear">Clear</button><button class="btn ghost" id="scancel">Cancel</button>${can("edit_visitor")?'<button class="btn del" id="swaive">Skip signature</button>':""}</div></div></div>`}
function initPad(){const c=$("#pad"),x=c.getContext("2d");let d=false,dirty=false;x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.lineWidth=2.4;x.lineCap="round";x.strokeStyle="#12302b";
 const p=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{d=dirty=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...p(e))};c.onpointermove=e=>{if(d){x.lineTo(...p(e));x.stroke()}};c.onpointerup=()=>{d=false};
 $("#sclear").onclick=()=>{x.fillRect(0,0,c.width,c.height);dirty=false};$("#scancel").onclick=()=>{sig=null;render()};
 const fin=img=>{const v=S.visitors.find(z=>z.id===sig.id),k=sig.to==="arrived"?"sigIn":"sigOut";if(img)v[k]={img,ts:nowT(),date:todayS()};else lg(v,"signature waived ("+k+")");setSt(v,sig.to);sig=null;save();render()};
 $("#sok").onclick=()=>{const er=$("#serr");if(!dirty){er.textContent="Please sign in the box.";return}if(sig.to==="arrived"&&!$("#agree").checked){er.textContent="The policy must be accepted.";return}fin(c.toDataURL("image/png"))};
 const w=$("#swaive");if(w)w.onclick=()=>fin(null)}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
let M={tt:"visitor",to:"",ch:"sms",text:"",err:""},sig=null,S=migrate(load()),view=location.hash.slice(1)||"overview",tf="open",editV=null,editH=null,hd=null,rd=todayS(),showCsv=false,R={from:dayOff(-7),to:todayS(),host:""};
const H=id=>S.hosts.find(h=>h.id===id),hn=id=>H(id)?H(id).name:"Unknown host",me=()=>S.users.find(u=>u.id===S.me)||{role:"none",name:""};
const can=p=>(S.roles[me().role]||[]).includes(p),pages=()=>Object.keys(PG).filter(k=>can(PG[k][1]));
const byTime=(a,b)=>a.time.localeCompare(b.time),vToday=h=>S.visitors.filter(v=>v.date===todayS()&&(!h||v.hostId===h));
const queue=h=>vToday(h).filter(v=>v.st==="arrived").sort((a,b)=>(b.vip-a.vip)||a.inn.localeCompare(b.inn));
const avgMeet=h=>avg(S.visitors.filter(v=>v.st==="left"&&(!h||v.hostId===h)).map(v=>dur(v.mt,v.out)).filter(ok));
function notify(hostId,text,kind){S.notes.unshift({id:uid(),hostId,text,kind:kind||"info",ts:nowT(),date:todayS(),read:false})}
function lg(v,t){(v.log=v.log||[]).push(todayS()+" "+nowT()+" · "+me().name+": "+t)}
function alerts(h){const a=[],n=nowM(),t=vToday(h),am=avgMeet(h)||30;
 t.forEach(v=>{
  if(v.st==="expected"&&mins(v.time)+10<n)a.push({k:"over",x:`${v.name} is ${n-mins(v.time)} min past the expected time and has not arrived.`});
  if(v.st==="arrived"&&n-mins(v.inn)>=10)a.push({k:"over",x:`${v.name} has waited ${n-mins(v.inn)} min for ${hn(v.hostId)}.`});
  if(v.st==="meeting"&&n-mins(v.mt)>am+10)a.push({k:"warn",x:`${hn(v.hostId)}’s meeting with ${v.name} is ${n-mins(v.mt)} min in, longer than the usual ${am} min.`})});
 const ex=t.filter(v=>v.st==="expected").sort(byTime);
 for(let i=0;i<ex.length-1;i++)if(ex[i].hostId===ex[i+1].hostId&&mins(ex[i+1].time)-mins(ex[i].time)<30)a.push({k:"warn",x:`${ex[i].name} (${ex[i].time}) and ${ex[i+1].name} (${ex[i+1].time}) are booked less than 30 min apart for ${hn(ex[i].hostId)}.`});
 return a}
function setSt(v,to){const t=nowT();v.st=to;
 if(to==="arrived"){v.inn=t;notify(v.hostId,`${v.name}${v.co?" ("+v.co+")":""} has arrived${v.purpose?" for: "+v.purpose:""}.`,v.vip?"vip":"arrival")}
 if(to==="meeting"){v.inn=v.inn||t;v.mt=t}
 if(to==="left"){v.inn=v.inn||t;v.mt=v.mt||t;v.out=t}
 lg(v,"status set to "+to+" at "+t);toast(v.name+" · "+({arrived:"checked in",meeting:"sent in to "+hn(v.hostId),left:"checked out"}[to]||to))}
const opts=(arr,sel)=>arr.map(([v,l])=>`<option value="${esc(v)}" ${v===sel?"selected":""}>${esc(l)}</option>`).join("");
const hostOpts=sel=>opts(S.hosts.map(h=>[h.id,h.name]),sel),list=(a,f,m)=>a.length?a.map(f).join(""):`<div class="empty">${m}</div>`;
const PRI={urgent:0,high:1,normal:2,low:3},ST={expected:"Expected",arrived:"Waiting in lobby",meeting:"With host",left:"Departed"};
const tagP=p=>`<span class="tag ${p}">${p}</span>`,od=t=>!t.done&&t.due&&t.due<todayS();

function vRow(v){const w=v.st==="arrived"?nowM()-mins(v.inn):dur(v.inn,v.mt),m=dur(v.mt,v.out);
 const tl=[v.date!==todayS()&&v.date,v.inn&&"In "+v.inn,v.mt&&"Seen "+v.mt,v.out&&"Out "+v.out,ok(w)&&"waited "+w+" min",ok(m)&&"met "+m+" min",v.sigIn&&"entry signed",v.sigOut&&"exit signed"].filter(Boolean).join(" · ");
 const b=(a,to,l,c)=>`<button class="btn sm ${c||""}" data-a="${a}" data-id="${v.id}" ${to?`data-to="${to}"`:""}>${l}</button>`;
 let x="";
 if(can("checkin_visitor"))x+={expected:b("vis","arrived","Check in"),arrived:b("vis","meeting","Send in"),meeting:b("vis","left","Check out","ghost"),left:""}[v.st];
 if(v.st==="arrived"&&can("ping_host"))x+=b("ping","","Notify host","ghost");
 if(can("send_visitor_messages")&&(v.ph||v.em))x+=b("msgV","","Message","ghost");
 if(can("edit_visitor"))x+=b("editV","","Edit","ghost");
 if(can("delete_visitor"))x+=b("delV","","Remove","del");
 return `<div class="row"><div class="time">${esc(v.time)}</div><div class="main"><div class="t">${esc(v.name)} ${v.vip?'<span class="tag vip">VIP</span>':""}</div>
 <div class="s">${esc(v.co)}${v.co?" · ":""}${esc(v.purpose)} · host ${esc(hn(v.hostId))}</div><div class="s">${esc([v.ph,v.em].filter(Boolean).join(" · "))}</div><div class="s">${esc(tl)}</div></div>
 <span class="tag ${v.st==="arrived"?"high":v.st==="meeting"?"ok":""}">${ST[v.st]}</span><div class="acts">${x}</div></div>`}
const taskRow=t=>`<div class="row ${t.done?"done":""}"><input type="checkbox" style="width:auto" ${t.done?"checked":""} ${can("manage_tasks")?"":"disabled"} data-a="tog" data-id="${t.id}" aria-label="Complete task"><div class="main"><div class="t">${esc(t.title)}</div><div class="s">${esc(t.cat)}${t.due?" · due "+esc(t.due):""}</div></div>${od(t)?'<span class="tag over">overdue</span>':""}${tagP(t.pri)}${can("manage_tasks")?`<button class="btn sm del" data-a="delT" data-id="${t.id}">Delete</button>`:""}</div>`;
const msgRow=m=>`<div class="row ${m.ret?"done":""}"><div class="time">${esc(m.at)}</div><div class="main"><div class="t">${esc(m.from)}</div><div class="s">${esc(m.body)}${m.ph?" · "+esc(m.ph):""}</div></div>${tagP(m.urg)}${can("manage_messages")?(m.ret?'<span class="tag ok">returned</span>':`<button class="btn sm" data-a="ret" data-id="${m.id}">Mark returned</button>`)+`<button class="btn sm del" data-a="delM" data-id="${m.id}">Delete</button>`:""}</div>`;
const evRow=e=>`<div class="row"><div class="time">${esc(e.time)}</div><div class="main"><div class="t">${esc(e.title)}</div><div class="s">${esc(e.loc)}${e.note?" · "+esc(e.note):""}</div></div>${can("manage_schedule")?`<button class="btn sm del" data-a="delE" data-id="${e.id}">Delete</button>`:""}</div>`;
const alertBox=a=>a.map(x=>`<div class="alert ${x.k}">${esc(x.x)}</div>`).join("");
const myNotes=()=>S.notes.filter(n=>can("view_all_hosts")||(n.hostId?n.hostId===me().hostId:can("view_reception")));

const V={
overview(){const t=vToday(),w=t.filter(v=>v.st==="arrived"),ot=S.tasks.filter(x=>!x.done).sort((a,b)=>PRI[a.pri]-PRI[b.pri]),up=S.events.filter(e=>e.date===todayS()&&e.time>=nowT()).sort(byTime);
 return `<header class="top"><div><div class="clock">${nowT()}</div><div class="sub">${greet()} · ${new Date().toLocaleDateString("en-GH",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div></div>
 <div class="pill ${w.length?"wait":""}">${w.length?w.length+" waiting: "+esc(w.map(x=>x.name).join(", ")):"Lobby is clear"}</div></header>
 <div class="grid"><div class="stat"><b>${t.filter(v=>v.st==="expected").length}</b><span>Still expected</span></div><div class="stat"><b>${t.filter(v=>v.st==="meeting").length}</b><span>In meetings now</span></div><div class="stat"><b>${t.filter(v=>v.st==="left").length}</b><span>Seen today</span></div><div class="stat"><b>${fm(avgMeet())}</b><span>Average meeting</span></div><div class="stat"><b>${ot.length}</b><span>Open tasks</span></div></div>
 ${alerts().length?`<section class="card"><h2>Needs attention</h2>${alertBox(alerts())}</section>`:""}
 <div class="cols"><section class="card"><h2>Next on the calendar</h2>${list(up.slice(0,4),evRow,"Nothing else scheduled today.")}</section><section class="card"><h2>Top priorities</h2>${list(ot.slice(0,4),taskRow,"All tasks are done.")}</section></div>
 <section class="card"><h2>Today’s visitors</h2>${list(t.slice().sort(byTime),vRow,"No visitors today.")}</section>`},
reception(){const v=editV&&S.visitors.find(x=>x.id===editV),e=!!v,f=(k,d="")=>esc(v?(v[k]??d):d),canF=e?can("edit_visitor"):can("add_visitor");
 const form=canF?`<form class="add ${e?"editing":""}" data-f="vis"><label>Name<input name="name" required value="${f("name")}"></label><label>Company<input name="co" value="${f("co")}"></label><label>Phone<input type="tel" name="ph" value="${f("ph")}"></label><label>Email<input type="email" name="em" value="${f("em")}"></label><label>Purpose<input name="purpose" value="${f("purpose")}"></label>
 <label>Host<input name="host" list="hl" required autocomplete="off" placeholder="Search hosts" value="${esc(v?hn(v.hostId):"")}"></label><datalist id="hl">${S.hosts.map(h=>`<option value="${esc(h.name)}">${esc(h.title)}</option>`).join("")}</datalist>
 <label>Date<input type="date" name="date" required value="${f("date",rd)}"></label><label>Expected at<input type="time" name="time" required value="${f("time",nowT())}"></label>
 <label>VIP guest<select name="vip"><option value="0">No</option><option value="1" ${v&&v.vip?"selected":""}>Yes</option></select></label>
 ${e?`<label>Status<select name="st">${opts(Object.entries(ST),v.st)}</select></label><label>Arrived<input type="time" name="inn" value="${f("inn")}"></label><label>Seen by host<input type="time" name="mt" value="${f("mt")}"></label><label>Departed<input type="time" name="out" value="${f("out")}"></label>`:""}
 <button class="btn">${e?"Save corrections":"Add visitor"}</button>${e?'<button type="button" class="btn ghost" data-a="cancel">Cancel</button>':""}</form>`:"";
 return `<h1>Reception</h1><p class="sub">Register guests, correct mistakes and record every arrival and departure.</p>${form}
 ${e?`<section class="card"><h2>Signatures</h2>${["sigIn","sigOut"].map(k=>v[k]?`<div class="s">${k==="sigIn"?"Entry":"Exit"} · ${v[k].date} ${v[k].ts}</div><img class="sig" alt="${k} signature" src="${v[k].img}">`:`<div class="s">${k==="sigIn"?"Entry":"Exit"}: not signed</div>`).join("")}</section><section class="card"><h2>Audit trail</h2>${(v.log||[]).length?v.log.map(l=>`<div class="s">${esc(l)}</div>`).join(""):'<div class="empty">No changes recorded.</div>'}</section>`:""}
 <div class="filters"><label>Show date<input type="date" data-a="rd" value="${rd}"></label></div>
 <section class="card">${list(S.visitors.filter(x=>x.date===rd).sort(byTime),vRow,"No visitors on this date.")}</section>`},
hostdesk(){const all=can("view_all_hosts");let hid=all?(hd||me().hostId||(S.hosts[0]||{}).id):me().hostId;
 if(!H(hid))return `<h1>Host desk</h1><div class="empty">This account is not linked to a host. An administrator can link it on the Access page.</div>`;
 hd=hid;const t=vToday(hid),inM=t.find(v=>v.st==="meeting"),q=queue(hid),ex=t.filter(v=>v.st==="expected").sort(byTime),nx=q[0]||ex[0],am=avgMeet(hid),n=nowM();
 const hist=S.visitors.filter(v=>v.hostId===hid&&v.st==="left").sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,12);
 const call=v=>can("checkin_visitor")?`<button class="btn sm" data-a="vis" data-id="${v.id}" data-to="meeting">Ready: send in</button>`:"";
 return `<header class="top"><div><h1>${esc(H(hid).name)}</h1><div class="sub">${esc(H(hid).title)} · ${esc(H(hid).dept)}</div></div>${all?`<label>Viewing host<select data-a="hsel">${hostOpts(hid)}</select></label>`:""}
 ${can("view_messenger")?'<button class="btn ghost" data-a="msgR">Message reception</button>':""}<div class="pill ${inM?"busy":q.length?"wait":""}">${inM?`In a meeting with ${esc(inM.name)} for ${n-mins(inM.mt)} min`:q.length?q.length+" waiting":"Free right now"}</div></header>
 <div class="grid"><div class="stat"><b>${q.length}</b><span>Waiting</span></div><div class="stat"><b>${ex.length}</b><span>Expected later</span></div><div class="stat"><b>${t.filter(v=>v.st==="left").length}</b><span>Seen today</span></div><div class="stat"><b>${fm(am)}</b><span>Typical meeting</span></div></div>
 ${alerts(hid).length?`<section class="card"><h2>Insights</h2>${alertBox(alerts(hid))}</section>`:""}
 <div class="cols"><section class="card"><h2>Up now</h2>${inM?`<div class="t">${esc(inM.name)} ${inM.vip?'<span class="tag vip">VIP</span>':""}</div><div class="s">${esc(inM.co)} · ${esc(inM.purpose)} · started ${inM.mt}</div>${am&&n-mins(inM.mt)<am?`<div class="s">Likely to finish around ${pad(Math.floor((mins(inM.mt)+am)/60)%24)}:${pad((mins(inM.mt)+am)%60)}</div>`:""}`:'<div class="empty">No one is in with this host.</div>'}
 <h2 style="margin-top:16px">Next up</h2>${nx?`<div class="t">${esc(nx.name)} ${nx.vip?'<span class="tag vip">VIP</span>':""}</div><div class="s">${esc(nx.purpose)} · ${nx.st==="arrived"?"waiting "+(n-mins(nx.inn))+" min":"expected at "+nx.time}</div>`:'<div class="empty">No one else today.</div>'}</section>
 <section class="card"><h2>Waiting room</h2>${list(q,(v,i)=>`<div class="row"><div class="pos">${i+1}</div><div class="main"><div class="t">${esc(v.name)} ${v.vip?'<span class="tag vip">VIP</span>':""}</div><div class="s">${esc(v.co)} · ${esc(v.purpose)} · waiting ${n-mins(v.inn)} min</div></div>${call(v)}</div>`,"Nobody is waiting.")}</section></div>
 <section class="card"><h2>Today’s line-up</h2>${list(t.slice().sort(byTime),vRow,"No visitors today.")}</section>
 <section class="card"><h2>History</h2>${hist.length?`<div class="scroll"><table><tr><th>Date</th><th>Visitor</th><th>Purpose</th><th class="c">Waited</th><th class="c">Met</th></tr>${hist.map(v=>`<tr><td>${v.date}</td><td>${esc(v.name)}</td><td>${esc(v.purpose)}</td><td class="c">${fm(dur(v.inn,v.mt))}</td><td class="c">${fm(dur(v.mt,v.out))}</td></tr>`).join("")}</table></div>`:'<div class="empty">No completed visits yet.</div>'}</section>`},
notifications(){const a=me().hostId&&!can("view_all_hosts")?alerts(me().hostId):can("view_all_hosts")?alerts():[],ns=myNotes();
 return `<h1>Notifications</h1><p class="sub">Arrivals, VIP alerts and reception requests.</p>${alertBox(a)}
 <div class="chips"><button data-a="readAll">Mark all read</button></div>
 <section class="card">${list(ns,n=>`<div class="row ${n.read?"":"unread"}"><div class="time">${n.ts}</div><div class="main"><div class="t">${esc(n.text)}</div><div class="s">${n.date} · for ${n.hostId?esc(hn(n.hostId)):"Reception"}</div></div>${n.kind==="vip"?'<span class="tag vip">VIP</span>':n.kind==="ping"?'<span class="tag high">reception</span>':n.kind==="msg"?'<span class="tag ok">message</span>':""}${n.read?"":`<button class="btn sm ghost" data-a="readN" data-id="${n.id}">Mark read</button>`}</div>`,"You’re all caught up.")}</section>`},
reports(){const rows=S.visitors.filter(v=>v.date>=R.from&&v.date<=R.to&&(!R.host||v.hostId===R.host)).sort((a,b)=>(a.date+(a.inn||a.time)).localeCompare(b.date+(b.inn||b.time)));
 const seen=rows.filter(v=>v.st==="left"),ws=rows.map(v=>dur(v.inn,v.mt)).filter(ok),ms=seen.map(v=>dur(v.mt,v.out)).filter(ok),stl=v=>v.st==="expected"&&v.date<todayS()?"No-show":ST[v.st];
 const hrs={};rows.filter(v=>v.inn).forEach(v=>{const h=v.inn.slice(0,2);hrs[h]=(hrs[h]||0)+1});const pk=Object.entries(hrs).sort((a,b)=>b[1]-a[1])[0];
 const csv=[["Date","Visitor","Company","Phone","Email","Purpose","Host","Expected","Arrived","Seen","Departed","Wait min","Meeting min","Status","Signed in","Signed out"]].concat(rows.map(v=>[v.date,v.name,v.co,v.ph||"",v.em||"",v.purpose,hn(v.hostId),v.time,v.inn||"",v.mt||"",v.out||"",dur(v.inn,v.mt)??"",dur(v.mt,v.out)??"",stl(v),v.sigIn?"yes":"no",v.sigOut?"yes":"no"])).map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
 return `<h1>Reports</h1><p class="sub">Arrival and departure times, waiting and meeting durations.</p>
 <div class="filters"><label>From<input type="date" data-a="rf" name="from" value="${R.from}"></label><label>To<input type="date" data-a="rf" name="to" value="${R.to}"></label><label>Host<select data-a="rf" name="host"><option value="">All hosts</option>${hostOpts(R.host)}</select></label>${can("export_reports")?'<button class="btn ghost" data-a="csv">'+(showCsv?"Hide CSV":"Show CSV to copy")+"</button>":""}</div>
 ${showCsv&&can("export_reports")?`<textarea readonly onfocus="this.select()">${esc(csv)}</textarea>`:""}
 <div class="grid"><div class="stat"><b>${rows.length}</b><span>Visits</span></div><div class="stat"><b>${fm(avg(ws))}</b><span>Average wait</span></div><div class="stat"><b>${ws.length?Math.max(...ws)+" min":"–"}</b><span>Longest wait</span></div><div class="stat"><b>${fm(avg(ms))}</b><span>Average meeting</span></div><div class="stat"><b>${rows.filter(v=>stl(v)==="No-show").length}</b><span>No-shows</span></div><div class="stat"><b>${pk?pk[0]+":00":"–"}</b><span>Busiest hour</span></div></div>
 <section class="card"><h2>By host</h2><div class="scroll"><table><tr><th>Host</th><th class="c">Visits</th><th class="c">Avg wait</th><th class="c">Avg meeting</th></tr>${S.hosts.map(h=>{const r=rows.filter(v=>v.hostId===h.id);return `<tr><td>${esc(h.name)}</td><td class="c">${r.length}</td><td class="c">${fm(avg(r.map(v=>dur(v.inn,v.mt)).filter(ok)))}</td><td class="c">${fm(avg(r.map(v=>dur(v.mt,v.out)).filter(ok)))}</td></tr>`}).join("")}</table></div></section>
 <section class="card"><h2>All visits</h2><div class="scroll"><table><tr><th>Date</th><th>Visitor</th><th>Contact</th><th>Host</th><th>Purpose</th><th>Expected</th><th>Arrived</th><th>Seen</th><th>Left</th><th class="c">Waited</th><th class="c">Met</th><th>Status</th><th class="c">Signed in/out</th></tr>${rows.map(v=>`<tr><td>${v.date}</td><td>${esc(v.name)}</td><td>${esc([v.ph,v.em].filter(Boolean).join(" · "))||"–"}</td><td>${esc(hn(v.hostId))}</td><td>${esc(v.purpose)}</td><td>${v.time}</td><td>${v.inn||"–"}</td><td>${v.mt||"–"}</td><td>${v.out||"–"}</td><td class="c">${fm(dur(v.inn,v.mt))}</td><td class="c">${fm(dur(v.mt,v.out))}</td><td>${stl(v)}</td><td class="c">${v.sigIn?"✓":"–"} / ${v.sigOut?"✓":"–"}</td></tr>`).join("")||'<tr><td colspan="13" class="empty">No visits in this range.</td></tr>'}</table></div></section>`},
hosts(){const h=editH&&H(editH);
 return `<h1>Hosts</h1><p class="sub">People visitors come to see. Changes appear in the searchable host field at reception.</p>
 <form class="add ${h?"editing":""}" data-f="host"><label>Full name<input name="name" required value="${esc(h&&h.name)}"></label><label>Title<input name="title" value="${esc(h&&h.title)}"></label><label>Department<input name="dept" value="${esc(h&&h.dept)}"></label><button class="btn">${h?"Save host":"Add host"}</button>${h?'<button type="button" class="btn ghost" data-a="cancel">Cancel</button>':""}</form>
 <section class="card">${list(S.hosts,x=>`<div class="row"><div class="main"><div class="t">${esc(x.name)}</div><div class="s">${esc(x.title)} · ${esc(x.dept)} · ${S.visitors.filter(v=>v.hostId===x.id).length} visits</div></div><button class="btn sm ghost" data-a="editH" data-id="${x.id}">Edit</button><button class="btn sm del" data-a="delH" data-id="${x.id}">Remove</button></div>`,"No hosts yet. Add one above.")}</section>`},
messenger(){const sv=can("send_visitor_messages"),T=(sv?[["visitor","Visitor"]]:[]).concat([["host","Host"],["reception","Reception"]]);
 if(!T.some(x=>x[0]===M.tt))M.tt=T[0][0];
 const vs=S.visitors.slice().sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,60);
 if(M.tt==="visitor"&&!vs.some(x=>x.id===M.to))M.to=(vs[0]||{}).id||"";
 if(M.tt==="host"&&!H(M.to))M.to=(S.hosts[0]||{}).id||"";
 const cv=m=>sv||(m.tt==="host"&&m.to===me().hostId)||(m.tt==="reception"&&can("view_reception"))||m.by===me().name;
 const lk=m=>m.ch==="email"?`mailto:${m.contact}?subject=${encodeURIComponent("Your visit")}&body=${encodeURIComponent(m.text)}`:m.ch==="sms"?`sms:${m.contact}?body=${encodeURIComponent(m.text)}`:"";
 return `<h1>Messenger</h1><p class="sub">Message visitors, hosts and reception. Visitor messages are logged here; use “Open in mail” or “Open in SMS” to deliver them from your own device.</p>
 <form class="add" data-f="chat"><label>To<select data-a="mf" name="tt">${opts(T,M.tt)}</select></label>${M.tt==="visitor"?`<label>Visitor<select data-a="mf" name="to">${opts(vs.map(x=>[x.id,x.name+" ("+x.date+")"]),M.to)}</select></label><label>Channel<select data-a="mf" name="ch">${opts([["sms","SMS"],["email","Email"]],M.ch)}</select></label><label>Template<select data-a="mtpl"><option value="">Choose…</option>${TPL.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join("")}</select></label>`:M.tt==="host"?`<label>Host<select data-a="mf" name="to">${hostOpts(M.to)}</select></label>`:""}
 <label style="grid-column:1/-1">Message<textarea data-m="text">${esc(M.text)}</textarea></label><button class="btn">Send</button>${M.err?`<div class="err">${esc(M.err)}</div>`:""}</form>
 <section class="card"><h2>Message log</h2>${list(S.chat.filter(cv).slice(0,50),m=>`<div class="row"><div class="time">${esc(m.ts)}</div><div class="main"><div class="t">${esc(m.by)} → ${esc(m.toName)} <span class="tag">${esc(m.ch)}</span></div><div class="s">${esc(m.text)}</div><div class="s">${esc(m.date)}</div></div>${lk(m)?`<a class="btn sm ghost" style="text-decoration:none" target="_blank" rel="noopener" href="${esc(lk(m))}">Open in ${m.ch==="email"?"mail":"SMS"}</a>`:""}</div>`,"No messages yet.")}</section>`},
tasks(){const f={open:t=>!t.done,done:t=>t.done,all:()=>true}[tf];
 return `<h1>Assistant tasks</h1><p class="sub">Errands, travel, meetings and personal items.</p>${can("manage_tasks")?`<form class="add" data-f="task"><label>Task<input name="title" required></label><label>Category<select name="cat"><option>Admin</option><option>Travel</option><option>Meetings</option><option>Personal</option><option>Finance</option></select></label><label>Priority<select name="pri"><option value="normal">Normal</option><option value="urgent">Urgent</option><option value="high">High</option><option value="low">Low</option></select></label><label>Due<input type="date" name="due" value="${todayS()}"></label><button class="btn">Add task</button></form>`:""}
 <div class="chips">${["open","done","all"].map(k=>`<button data-a="tf" data-k="${k}" aria-pressed="${tf===k}">${{open:"Open",done:"Completed",all:"All"}[k]}</button>`).join("")}</div>
 <section class="card">${list(S.tasks.filter(f).sort((a,b)=>PRI[a.pri]-PRI[b.pri]),taskRow,"No tasks here.")}</section>`},
messages(){return `<h1>Calls and messages</h1><p class="sub">Take messages and track callbacks.</p>${can("manage_messages")?`<form class="add" data-f="msg"><label>From<input name="from" required></label><label>Message<input name="body" required></label><label>Phone or email<input name="ph"></label><label>Urgency<select name="urg"><option value="normal">Normal</option><option value="urgent">Urgent</option><option value="low">Low</option></select></label><button class="btn">Log message</button></form>`:""}<section class="card">${list(S.messages.slice().sort((a,b)=>a.ret-b.ret||PRI[a.urg]-PRI[b.urg]),msgRow,"No messages logged.")}</section>`},
schedule(){return `<h1>Schedule</h1><p class="sub">Today’s agenda with prep notes.</p>${can("manage_schedule")?`<form class="add" data-f="ev"><label>Time<input type="time" name="time" required></label><label>Title<input name="title" required></label><label>Location<input name="loc"></label><label>Prep note<input name="note"></label><button class="btn">Add to agenda</button></form>`:""}<section class="card">${list(S.events.filter(e=>e.date===todayS()).sort(byTime),evRow,"Nothing scheduled today.")}</section>`},
access(){return `<h1>Access</h1><p class="sub">Create users and decide exactly what each role can see and do.</p>
 <form class="add" data-f="user"><label>Full name<input name="name" required></label><label>Username<input name="un" required autocomplete="off"></label><label>Password<input name="pw" required minlength="8" autocomplete="off" placeholder="8+ characters"></label><label>Role<select name="role">${opts(Object.entries(RN),"host")}</select></label><label>Linked host<select name="hostId"><option value="">None</option>${hostOpts()}</select></label><button class="btn">Add user</button></form>
 <section class="card"><h2>Users</h2>${S.users.map(u=>`<div class="row"><div class="main"><div class="t">${esc(u.name)}</div><div class="s">@${esc(u.un)}</div></div><select style="width:auto" data-a="urole" data-id="${u.id}">${opts(Object.entries(RN),u.role)}</select><select style="width:auto" data-a="uhost" data-id="${u.id}"><option value="">No host</option>${hostOpts(u.hostId)}</select><button class="btn sm ghost" data-rp="${u.id}">Reset password</button>${u.id!==S.me?`<button class="btn sm del" data-a="delU" data-id="${u.id}">Remove</button>`:""}</div>`).join("")}</section>
 <section class="card"><h2>Role permissions</h2><div class="scroll"><table><tr><th>Permission</th>${Object.keys(RN).map(r=>`<th class="c">${RN[r]}</th>`).join("")}</tr>${ALL.map(p=>`<tr><td>${PERMS[p]}</td>${Object.keys(RN).map(r=>`<td class="c"><input type="checkbox" style="width:auto" data-a="perm" data-role="${r}" data-p="${p}" ${S.roles[r].includes(p)?"checked":""} ${r==="admin"?"disabled":""} aria-label="${RN[r]}: ${PERMS[p]}"></td>`).join("")}</tr>`).join("")}</table></div></section>`}
};

function render(){const auth=S.users.some(u=>u.id===S.me);document.body.classList.toggle("authed",auth);if(!auth){$("#dlg").innerHTML="";return}const pg=pages();if(!pg.includes(view))view=pg[0]||"";
 const unread=myNotes().filter(n=>!n.read).length,bd={reception:vToday().filter(v=>v.st==="arrived").length,notifications:unread,messages:S.messages.filter(m=>!m.ret).length};
 $("#nav").innerHTML=`<div class="brand"><span class="logo">A</span><span>Adom Holdings<small>Front desk &amp; executive office</small></span></div>${pg.map(k=>`<button data-v="${k}" aria-current="${k===view?"page":"false"}"><span class="ni">${IC[k]||""}${PG[k][0]}</span>${bd[k]&&can(k==="messages"?"view_messages":PG[k][1])?`<span class="n">${bd[k]}</span>`:""}</button>`).join("")}<div class="sp"></div>
 <div class="uc"><div class="av">${esc(nm(me().name).split(" ").map(w=>w[0]).slice(0,2).join(""))}</div><div><b>${esc(me().name)}</b><small>${RN[me().role]||""}</small></div></div><button id="theme">Switch theme</button><button data-out>Sign out</button>`;
 $("#main").innerHTML=view?V[view]():'<h1>No access</h1><p class="sub">This account has no permissions yet. Ask an administrator.</p>';
 $("#dlg").innerHTML=sig?sigHtml():"";if(sig)initPad()}
const AP={vis:"checkin_visitor",delV:"delete_visitor",editV:"edit_visitor",ping:"ping_host",msgV:"send_visitor_messages",delT:"manage_tasks",tog:"manage_tasks",ret:"manage_messages",delM:"manage_messages",delE:"manage_schedule",editH:"manage_hosts",delH:"manage_hosts",delU:"manage_access"};
document.addEventListener("click",e=>{
 const v=e.target.closest("[data-v]");if(v){view=v.dataset.v;location.hash=view;render();return}
 if(e.target.id==="theme"){const r=document.documentElement,d=r.dataset.theme==="dark"||(!r.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches);r.dataset.theme=d?"light":"dark";return}
 const b=e.target.closest("button[data-a]");if(!b)return;const a=b.dataset.a,id=b.dataset.id;if(AP[a]&&!can(AP[a]))return;
 const vi=S.visitors.find(x=>x.id===id);
 if(a==="tf")tf=b.dataset.k;
 else if(a==="vis"){const to=b.dataset.to;if(to==="arrived"||to==="left")sig={id,to};else setSt(vi,to)}
 else if(a==="ping"){notify(vi.hostId,`Reception: ${vi.name} is waiting${vi.purpose?" for: "+vi.purpose:""}.`,"ping");lg(vi,"host notified");toast("Host notified")}
 else if(a==="msgV"){M.tt="visitor";M.to=id;M.text="";M.err="";view="messenger";location.hash=view}
 else if(a==="msgR"){M.tt="reception";M.text="";M.err="";view="messenger";location.hash=view}
 else if(a==="editV"){editV=id;view="reception";location.hash=view}
 else if(a==="cancel"){editV=null;editH=null}
 else if(a==="delV")S.visitors=S.visitors.filter(x=>x.id!==id);
 else if(a==="delT")S.tasks=S.tasks.filter(x=>x.id!==id);
 else if(a==="delM")S.messages=S.messages.filter(x=>x.id!==id);
 else if(a==="delE")S.events=S.events.filter(x=>x.id!==id);
 else if(a==="ret")S.messages.find(x=>x.id===id).ret=true;
 else if(a==="editH")editH=id;
 else if(a==="delH"){S.hosts=S.hosts.filter(x=>x.id!==id);S.users.forEach(u=>{if(u.hostId===id)delete u.hostId})}
 else if(a==="delU")S.users=S.users.filter(x=>x.id!==id);
 else if(a==="readN")S.notes.find(x=>x.id===id).read=true;
 else if(a==="readAll")myNotes().forEach(n=>n.read=true);
 else if(a==="csv")showCsv=!showCsv;
 save();render()});
document.addEventListener("change",e=>{const t=e.target,a=t.dataset.a;if(!a)return;
 if(a==="tog"&&can("manage_tasks"))S.tasks.find(x=>x.id===t.dataset.id).done=t.checked;
 else if(a==="rd")rd=t.value||todayS();
 else if(a==="rf")R[t.name]=t.value;
 else if(a==="hsel")hd=t.value;
 else if(a==="mf"){M[t.name]=t.value;if(t.name==="tt"){M.to="";M.err=""}}
 else if(a==="mtpl"){const v=S.visitors.find(x=>x.id===M.to);if(v&&t.value!=="")M.text=TPL[+t.value][1].replace("{name}",v.name).replace("{host}",hn(v.hostId)).replace("{time}",v.time)}
 else if(a==="me")S.me=t.value;
 else if(can("manage_access")){
  if(a==="urole")S.users.find(x=>x.id===t.dataset.id).role=t.value;
  if(a==="uhost"){const u=S.users.find(x=>x.id===t.dataset.id);if(t.value)u.hostId=t.value;else delete u.hostId}
  if(a==="perm"){const r=S.roles[t.dataset.role],p=t.dataset.p,i=r.indexOf(p);if(t.checked&&i<0)r.push(p);if(!t.checked&&i>=0)r.splice(i,1)}}
 save();render()});
document.addEventListener("input",e=>{if(e.target.name==="host")e.target.setCustomValidity("");if(e.target.dataset.m==="text")M.text=e.target.value});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="lf"||e.target.dataset.f==="user")return;const lbl={vis:"Visitor saved",task:"Task added",msg:"Message logged",ev:"Added to agenda",host:"Host saved",chat:"Message sent"}[e.target.dataset.f],b4=JSON.stringify(S).length;if(lbl)queueMicrotask(()=>{if(JSON.stringify(S).length!==b4)toast(lbl)});const f=e.target,d=Object.fromEntries(new FormData(f)),k=f.dataset.f;
 if(k==="vis"){const h=S.hosts.find(x=>x.name.toLowerCase()===d.host.trim().toLowerCase());
  if(!h){f.host.setCustomValidity("Choose a host from the list");f.host.reportValidity();return}
  const nv={name:d.name.trim(),co:d.co,ph:d.ph,em:d.em,purpose:d.purpose,hostId:h.id,date:d.date,time:d.time,vip:d.vip==="1"};
  if(editV){if(!can("edit_visitor"))return;const v=S.visitors.find(x=>x.id===editV),ch=[];
   const nw={...nv,st:d.st,inn:d.inn||undefined,mt:d.mt||undefined,out:d.out||undefined};
   Object.keys(nw).forEach(c=>{if((v[c]||"")!==(nw[c]||""))ch.push(c+": "+(c==="hostId"?hn(v[c])+" to "+hn(nw[c]):(v[c]??"–")+" to "+(nw[c]??"–")))});
   Object.assign(v,nw);if(ch.length)lg(v,"corrected "+ch.join("; "));editV=null}
  else{if(!can("add_visitor"))return;const v={id:uid(),st:"expected",log:[],...nv};lg(v,"registered");S.visitors.push(v);notify(h.id,`${v.name} is expected on ${v.date} at ${v.time}${v.purpose?" for: "+v.purpose:""}.`,v.vip?"vip":"info")}}
 else if(k==="chat"&&can("view_messenger")){const text=(M.text||"").trim(),to=M.to;let tn="Reception",ch="in-app",contact="";
  if(!text){M.err="Write a message first.";render();return}
  if(M.tt==="visitor"){if(!can("send_visitor_messages"))return;const v=S.visitors.find(x=>x.id===to);ch=M.ch;if(!v){M.err="Choose a visitor.";render();return}tn=v.name;contact=ch==="email"?v.em:v.ph;if(!contact){M.err=v.name+" has no "+(ch==="email"?"email address":"phone number")+" on file.";render();return}lg(v,ch+" message sent")}
  else if(M.tt==="host"){const h=H(to);if(!h){M.err="Choose a host.";render();return}tn=h.name;notify(h.id,`Message from ${me().name}: ${text}`,"msg")}
  else S.notes.unshift({id:uid(),hostId:null,text:`${me().name}: ${text}`,kind:"msg",ts:nowT(),date:todayS(),read:false});
  S.chat.unshift({id:uid(),tt:M.tt,to,ch,toName:tn,contact,text,by:me().name,ts:nowT(),date:todayS()});M.text="";M.err=""}
 else if(k==="task"&&can("manage_tasks"))S.tasks.push({id:uid(),title:d.title,cat:d.cat,pri:d.pri,due:d.due,done:false});
 else if(k==="msg"&&can("manage_messages"))S.messages.push({id:uid(),from:d.from,body:d.body,ph:d.ph,urg:d.urg,at:nowT(),ret:false});
 else if(k==="ev"&&can("manage_schedule"))S.events.push({id:uid(),time:d.time,title:d.title,loc:d.loc,note:d.note,date:todayS()});
 else if(k==="host"&&can("manage_hosts")){if(editH){Object.assign(H(editH),{name:d.name.trim(),title:d.title,dept:d.dept});editH=null}else S.hosts.push({id:uid(),name:d.name.trim(),title:d.title,dept:d.dept})}
 else if(k==="user"&&can("manage_access")){const u={id:uid(),name:d.name,role:d.role};if(d.hostId)u.hostId=d.hostId;S.users.push(u)}
 save();render()});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(PG[h]&&h!==view){view=h;render()}});
setInterval(()=>{const a=document.activeElement;if(!sig&&["overview","hostdesk","notifications"].includes(view)&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()},30000);

const nm=n=>n.replace(/^(Dr\.|Mr\.|Mrs\.|Madam|Alhaji|Rev\.)\s+/,""),greet=()=>{const h=new Date().getHours();return(h<12?"Good morning":h<17?"Good afternoon":"Good evening")+", "+me().name};
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC={overview:ic('<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'),reception:ic('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="14" cy="12" r="1"/>'),hostdesk:ic('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 11l2 2 4-4"/>'),notifications:ic('<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0"/>'),reports:ic('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),hosts:ic('<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 6M22 20c0-3-2-5-4-5.5"/>'),tasks:ic('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>'),messages:ic('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>'),messenger:ic('<path d="M22 3L2 11l7 3 3 7zM9 14l13-11"/>'),schedule:ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),access:ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>')};
const DEMO=[["selasi","Admin@2026","Administrator","Selasi Agbeko"],["akua","Reception@2026","Receptionist","Akua Boadu"],["naa","Assist@2026","Executive assistant","Naa Adjeley Lamptey"],["kwabena","CEO@2026","Host · CEO","Dr. Kwabena Osei-Bonsu"],["efua","CFO@2026","Host · CFO","Efua Mensah-Quartey"],["yaw","Legal@2026","Host · Legal","Yaw Darko"],["adwoa","COO@2026","Host · COO","Adwoa Sarpong"]];
function toast(t,k,ms){const d=document.createElement("div");d.className="toast "+(k||"");d.textContent=t;$("#toasts").appendChild(d);setTimeout(()=>d.remove(),ms||3200)}
const SK="adom-session";let MEM=null;
const getSess=()=>{try{return sessionStorage.getItem(SK)}catch(e){return MEM}},setSess=v=>{MEM=v;try{v?sessionStorage.setItem(SK,v):sessionStorage.removeItem(SK)}catch(e){}};
async function hash(s){try{if(typeof crypto!=="undefined"&&crypto.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}}catch(e){}let a=0xdeadbeef,c=0x41c6ce57;for(let i=0;i<s.length;i++){const k=s.charCodeAt(i);a=Math.imul(a^k,2654435761);c=Math.imul(c^k,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(c^(c>>>13),3266489909);c=Math.imul(c^(c>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return"f"+(4294967296*(2097151&c)+(a>>>0)).toString(16)}
const loginMsg=(t,bad)=>{const e=$("#lerr");e.textContent=t;e.className="lerr"+(bad?" bad":"")};
let tries=0,lock=0,last=Date.now();
function logout(msg){S.me=null;setSess(null);view="overview";editV=editH=hd=sig=null;M.text="";M.err="";save();render();loginMsg(msg||"");$("#un").focus()}
document.addEventListener("submit",async e=>{if(e.target.id!=="lf")return;e.preventDefault();
 if(Date.now()<lock){loginMsg("Too many attempts. Try again in "+Math.ceil((lock-Date.now())/1000)+" seconds.",1);return}
 const un=$("#un").value.trim().toLowerCase(),pw=$("#pw").value,u=S.users.find(x=>x.un===un),h=await hash((u?u.salt:"x")+pw);
 if(u&&u.pwd===h){tries=0;S.me=u.id;setSess(u.id);last=Date.now();$("#pw").value="";loginMsg("");const pg=pages(),hh=location.hash.slice(1);view=pg.includes(hh)?hh:pg[0]||"";if(view)location.hash=view;render();toast("Welcome, "+nm(u.name).split(" ")[0])}
 else{if(++tries>=5){lock=Date.now()+30000;tries=0}loginMsg("Incorrect username or password.",1)}});
document.addEventListener("submit",async e=>{const f=e.target;if(f.dataset.f!=="user"||!can("manage_access"))return;const d=Object.fromEntries(new FormData(f)),un=d.un.trim().toLowerCase();
 if(!/^[a-z0-9._-]+$/.test(un)){toast("Usernames use letters, numbers, dots, dashes and underscores.","bad");return}
 if(S.users.some(u=>u.un===un)){toast("That username is already taken.","bad");return}
 if(d.pw.length<8){toast("Password must be at least 8 characters.","bad");return}
 const u={id:uid(),name:d.name.trim(),un,role:d.role,salt:uid()};u.pwd=await hash(u.salt+d.pw);if(d.hostId)u.hostId=d.hostId;S.users.push(u);save();render();toast("User created: @"+un,"ok")});
document.addEventListener("click",async e=>{
 if(e.target.closest("[data-out]")){logout("You have been signed out.");return}
 if(e.target.id==="showpw"){const p=$("#pw"),s=p.type==="password";p.type=s?"text":"password";e.target.textContent=s?"Hide":"Show";return}
 const dm=e.target.closest("[data-demo]");if(dm){const[u,p]=dm.dataset.demo.split("|");$("#un").value=u;$("#pw").value=p;$("#lf").requestSubmit();return}
 const rp=e.target.closest("[data-rp]");if(rp&&can("manage_access")){const u=S.users.find(x=>x.id===rp.dataset.rp),tmp="Gh"+Math.random().toString(36).slice(2,8)+"#7";u.salt=uid();u.pwd=await hash(u.salt+tmp);save();toast("Temporary password for "+u.name+": "+tmp+" (note it down)","ok",12000)}});
["click","keydown","pointerdown"].forEach(ev=>addEventListener(ev,()=>{last=Date.now()}));
setInterval(()=>{if(S.me&&Date.now()-last>20*60000)logout("Signed out after 20 minutes of inactivity.")},30000);
async function boot(){for(const u of S.users){if(u.pw0){u.salt=uid();u.pwd=await hash(u.salt+u.pw0);delete u.pw0}}
 $("#demo").innerHTML=DEMO.map(([u,p,r,n])=>`<button type="button" data-demo="${u}|${p}">${n}<span>${r} · ${u}</span></button>`).join("");
 const s=getSess();S.me=S.users.some(u=>u.id===s)?s:null;save();render();if(!S.me)$("#un").focus()}
boot();
