/* Messages: WhatsApp-Web-style two-pane chat (people + chats on the left, conversation on the right) with replies,
   read receipts, file attachments and scheduled sending. Call log lives on the Reception page. */
const callLog=V.messages,recVisit=V.reception;
const _lsb=k=>{try{return localStorage.getItem(k)==="1"}catch(e){return false}};
let MT="chats",thr=null,MC={ch:"sms"},RP=null,CHQ="",CHF="all",DRAFT="",PEND=[],SCH={open:false,at:""},RM="visit",CHC=_lsb("efd-chc"),NAVC=_lsb("efd-navc");
const MAXF=25*1024*1024,MAXN=10;
const ic2=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICH=ic2('<path d="M15 6l-6 6 6 6"/>'),ICPIN=ic2('<path d="M21 11l-8.5 8.5a5 5 0 01-7-7L14 4a3.3 3.3 0 014.7 4.7L10 17.4a1.7 1.7 0 01-2.4-2.4L15 7.6"/>'),ICCLK=ic2('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),ICSEND=ic2('<path d="M22 3L2 11l7 3 3 7z"/><path d="M9 14l13-11"/>'),ICTH=ic2('<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 010 18" fill="currentColor"/>'),ICBEL=ic2('<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0"/>'),ICMUTE=ic2('<path d="M6 8a6 6 0 019-5M18 8c0 4 1 6 2 7M3 16s3-1 3-8M10 20a2 2 0 004 0M3 3l18 18"/>'),ICOUT=ic2('<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>');
const iso=()=>new Date().toISOString(),meEp=()=>"u:"+me().id;
const myEps=()=>{const s=new Set([meEp()]);if(me().hostId)s.add("h:"+me().hostId);else myBr().forEach(b=>s.add("desk:"+b));return s};
const userOf=e=>RAW(S).users.find(u=>u.id===e.slice(2));
const epName=e=>!e?"":e.startsWith("u:")?(userOf(e)||{name:"Former user"}).name:e.startsWith("desk:")?"Front desk"+(S.branches.length>1?" · "+brName(e.slice(5)):""):e.startsWith("h:")?hnAll(e.slice(2)):e==="g:all"?"All staff":e.startsWith("g:")?brName(e.slice(2))+" team":"";
const mClock=s=>new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
const mStamp=s=>{const d=new Date(s);return(d.toDateString()===new Date().toDateString()?"":d.toLocaleDateString("en-GH",{day:"numeric",month:"short"})+", ")+mClock(s)};
const mGap=ms=>{const m=Math.round(ms/6e4);if(m<1)return"under 1 min";if(m<60)return m+" min";const h=Math.floor(m/60);if(h<24)return h+" h"+(m%60?" "+m%60+" min":"");return Math.floor(h/24)+" d "+(h%24)+" h"};
const KIND={app:"In-app",sms:"SMS",email:"Email"},mySide=()=>S.cfg.mySide==="right"?"right":"left";
const dayLabel=s=>{const d=new Date(s),t=new Date(),y=new Date(Date.now()-864e5);return d.toDateString()===t.toDateString()?"Today":d.toDateString()===y.toDateString()?"Yesterday":d.toLocaleDateString("en-GH",{weekday:"short",day:"numeric",month:"short",year:"numeric"})};
const who=m=>m.fuid===me().id?"You":esc(m.fname);
const mPreview=m=>m.text||(m.files&&m.files.length?"📎 "+m.files[0].name+(m.files.length>1?" +"+(m.files.length-1):""):"");
const inGroup=g=>g==="g:all"||branchesFor(me()).includes(g.slice(2)),groupMembers=g=>RAW(S).users.filter(u=>g==="g:all"||branchesFor(u).includes(g.slice(2))),myGroups=()=>["g:all"].concat(myBr().map(b=>"g:"+b));
const isGrp=m=>!!m.to&&m.to.startsWith("g:");
function mRead(m){if(isGrp(m)){const mem=groupMembers(m.to).filter(u=>u.id!==m.fuid),r=m.reads||{},n=mem.filter(u=>r[u.id]).length,all=mem.length>0&&n===mem.length;return{group:true,n,of:mem.length,read:all,at:all?mem.map(u=>r[u.id]).sort().pop():null}}return{group:false,read:!!m.readAt,at:m.readAt||null}}
const mReadAt=m=>mRead(m).at;
function myUnread(){const E=myEps(),id=me().id;return S.chat.filter(m=>m.k==="app"&&!m.sched&&(isGrp(m)?(m.fuid!==id&&inGroup(m.to)&&!(m.reads&&m.reads[id])):(E.has(m.to)&&!m.readAt)))}
const msgUnread=()=>myUnread().length;
function deliverDue(){const now=iso();let c=0;for(const m of S.chat)if(m.sched&&m.sched<=now){m.was=m.sched;m.at=now;delete m.sched;c++}if(c)save();return c>0}
/* ---- attachments (stored in their own IndexedDB so the main state stays small) ---- */
let _fdb=null;const MEMF=new Map();
const fdb=()=>_fdb||(_fdb=new Promise((res,rej)=>{if(typeof indexedDB==="undefined")return rej(new Error("no idb"));const r=indexedDB.open("efd-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
async function putFile(id,blob){try{const db=await fdb();await new Promise((res,rej)=>{const tx=db.transaction("f","readwrite");tx.objectStore("f").put(blob,id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}catch(e){MEMF.set(id,blob)}}
async function getFile(id){if(MEMF.has(id))return MEMF.get(id);try{const db=await fdb();return await new Promise((res,rej)=>{const q=db.transaction("f").objectStore("f").get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}catch(e){return null}}
const fIcon=n=>{const x=(String(n).split(".").pop()||"").toLowerCase();return/^(png|jpe?g|gif|webp|bmp|svg)$/.test(x)?"🖼":x==="pdf"?"📄":/^(xls|xlsx|csv|ods)$/.test(x)?"📊":/^(doc|docx|txt|rtf|odt|md)$/.test(x)?"📝":/^(ppt|pptx|odp)$/.test(x)?"📽":/^(zip|rar|7z|gz|tar)$/.test(x)?"🗜":/^(mp3|wav|m4a|ogg|aac)$/.test(x)?"🎵":/^(mp4|mov|avi|mkv|webm)$/.test(x)?"🎬":"📎"};
const fSize=b=>b<1024?b+" B":b<1048576?Math.round(b/1024)+" KB":(b/1048576).toFixed(1)+" MB";
const isImg=f=>(/^image\//.test(f.type)&&!/svg/.test(f.type))||/\.(png|jpe?g|gif|webp|bmp)$/i.test(f.name);
const filesHtml=m=>m.files&&m.files.length?`<div class="atts">${m.files.map(f=>isImg(f)?`<img class="att-img" data-fid="${f.id}" alt="${esc(f.name)}" title="${esc(f.name)}" tabindex="0">`:`<button type="button" class="att" data-dl="${f.id}" data-name="${esc(f.name)}"><span class="fi">${fIcon(f.name)}</span><div><b>${esc(f.name)}</b><small>${fSize(f.size)} · Download</small></div></button>`).join("")}</div>`:"";
/* ---- bubbles ---- */
function mStatus(m){if(m.sched)return`<span class="tag">🕒 Scheduled</span>`;if(m.k!=="app")return`<span class="tag">Sent by ${KIND[m.k]} · delivery not tracked</span>`;const r=mRead(m);
 if(r.group){const nm2=groupMembers(m.to).filter(u=>u.id!==m.fuid&&m.reads&&m.reads[u.id]).map(u=>u.name).join(", ")||"No one yet";return r.read?`<span class="tag ok" title="${esc(nm2)}">✓✓ Read by everyone · ${mGap(new Date(r.at)-new Date(m.at))} after sending</span>`:`<span class="tag high" title="${esc(nm2)}">✓ Read by ${r.n} of ${r.of}</span>`}
 return r.read?`<span class="tag ok">✓✓ Read ${mStamp(m.readAt)} · ${mGap(new Date(m.readAt)-new Date(m.at))} after sending${m.readBy?" · "+esc(m.readBy):""}</span>`:`<span class="tag high">✓ Sent · pending for ${mGap(Date.now()-new Date(m.at))}</span>`}
function quoteHtml(m){if(!m.re)return"";const q=S.chat.find(x=>x.id===m.re);return q?`<button type="button" class="quote" data-jump="${q.id}" aria-label="Go to the replied message"><b>${who(q)}</b><span>${esc(mPreview(q).slice(0,90))}</span></button>`:'<div class="quote gone"><span>Original message unavailable</span></div>'}
function bubble(m){const out=m.k!=="app"||myEps().has(m.from),sys=m.from.startsWith("u:")?"":" · "+esc(epName(m.from)),pend=!!m.sched;
 return `<div class="bub ${out?"out":"in"}${pend?" pend":""}" id="m-${m.id}" data-sel="${m.id}" data-k="${m.k}">${quoteHtml(m)}<div class="bn">${out?(m.fuid===me().id?"You":esc(m.fname)+" (front desk)"):esc(m.fname)+sys}</div>${m.text?`<div class="bt">${esc(m.text)}</div>`:""}${filesHtml(m)}<div class="bm">${pend?`🕒 Scheduled for ${mStamp(m.sched)}<div class="pacts"><button type="button" class="btn sm" data-sendnow="${m.id}">Send now</button><button type="button" class="btn sm del" data-cancelsch="${m.id}">Cancel</button></div>`:out?`Sent ${mStamp(m.at)}<br>${mStatus(m)}`:`Received ${mStamp(m.at)}${(!isGrp(m)&&m.readAt)?` · you read it ${mStamp(m.readAt)} (${mGap(new Date(m.readAt)-new Date(m.at))} later)`:""}`}</div></div>`}
function markRead(tid){let c=0;const E=myEps(),id=me().id;for(const m of S.chat){if(m.tid!==tid||m.k!=="app"||m.sched)continue;if(isGrp(m)){if(m.fuid!==id&&inGroup(m.to)&&!(m.reads&&m.reads[id])){(m.reads=m.reads||{})[id]=iso();c++}}else if(E.has(m.to)&&!m.readAt){m.readAt=iso();m.readBy=me().name;c++}}if(c)save();return c}
const otherEp=tid=>{const E=myEps(),p=tid.split("|");return p.find(x=>!E.has(x))||p[1]||p[0]};
const visName=tid=>{const v=RAW(S).visitors.find(x=>"x:v:"+x.id===tid);if(v)return v.name;const m=S.chat.find(x=>x.tid===tid);return m?m.tname:"Visitor"};
const threadName=tid=>tid.startsWith("g:")?epName(tid):tid.startsWith("x:")?visName(tid):epName(otherEp(tid));
/* ---- sidebar data ---- */
function threadsOf(){const mp=new Map(),E=myEps(),id=me().id;for(const g of myGroups())mp.set(g,{tid:g,last:null,un:0,has:true});
 for(const m of S.chat){if(m.sched&&m.fuid!==id)continue;let ok2;if(m.k!=="app")ok2=true;else if(isGrp(m))ok2=inGroup(m.to);else ok2=E.has(m.from)||E.has(m.to);if(!ok2)continue;let t=mp.get(m.tid);if(!t)mp.set(m.tid,t={tid:m.tid,last:null,un:0,has:true});if(!m.sched&&(!t.last||m.at>t.last.at))t.last=m}
 for(const m of myUnread()){const t=mp.get(m.tid);if(t)t.un++}return[...mp.values()].sort((a,b)=>(b.last?b.last.at:"").localeCompare(a.last?a.last.at:""))}
function sideItems(){const E=myEps(),id=me().id,th=threadsOf(),have=new Set(th.map(t=>t.tid));
 const chats=th.filter(t=>t.last||t.tid.startsWith("g:")||S.chat.some(m=>m.tid===t.tid)).map(t=>({tid:t.tid,name:threadName(t.tid),kind:t.tid.startsWith("g:")?"g":t.tid.startsWith("x:")?"x":"d",last:t.last,un:t.un}));
 const people=[];for(const u of RAW(S).users){if(u.id===id)continue;const tid=[meEp(),"u:"+u.id].sort().join("|");if(!have.has(tid))people.push({tid,name:u.name,sub:(RN[u.role]||u.role)+(u.hostId?" · "+hnAll(u.hostId):"")+" · "+((u.br||[]).includes("*")?"All branches":branchesFor(u).map(brName).join(", "))})}
 for(const b of scopeIds()){const de="desk:"+b;if(E.has(de))continue;const tid=[meEp(),de].sort().join("|");if(!have.has(tid))people.push({tid,name:epName(de),sub:"Branch front desk"})}
 people.sort((a,b)=>a.name.localeCompare(b.name));return{chats,people}}
function sideListHtml(){const q=CHQ.trim().toLowerCase(),{chats,people}=sideItems();let C=chats.filter(c=>!q||c.name.toLowerCase().includes(q));if(CHF==="unread")C=C.filter(c=>c.un>0);if(CHF==="groups")C=C.filter(c=>c.kind==="g");
 const P=CHF==="all"?people.filter(p=>!q||p.name.toLowerCase().includes(q)||p.sub.toLowerCase().includes(q)):[];
 const prev=c=>{const m=c.last;if(!m)return c.kind==="g"?"No messages yet":"Scheduled message";const mine=m.k!=="app"||myEps().has(m.from),pre=mine?(m.k!=="app"?"":(mRead(m).read?"✓✓ ":"✓ ")):(c.kind==="g"?esc(m.fname.split(" ")[0])+": ":"");return pre+esc(mPreview(m).slice(0,60))};
 const row=(x,chat)=>`<button class="irow ${x.un?"unread":""} ${x.tid===thr?"active":""}" data-thr="${esc(x.tid)}"><div class="av2 ${x.kind==="g"?"grp":""}">${x.kind==="g"?"#":esc((x.name||"?")[0])}</div><div class="main"><div class="t">${esc(x.name)}</div><div class="s">${chat?prev(x):esc(x.sub)}</div></div>${chat?`<div class="rt"><span class="s">${x.last?mStamp(x.last.at):""}</span>${x.un?`<span class="n">${x.un}</span>`:""}</div>`:""}</button>`;
 return C.map(c=>row(c,true)).join("")+(P.length?`<div class="wa-div">People</div>`+P.map(p=>row(p,false)).join(""):"")||'<div class="empty" style="padding:14px">Nothing matches.</div>'}
const sideHtml=()=>`<aside class="wa-side" aria-label="Chats and people"><div class="wa-sh"><b>Chats</b><button class="icb chtog" data-chtoggle aria-label="Collapse chat list" aria-expanded="${!CHC}">${ICH}</button></div><div class="wa-search"><input data-chs value="${esc(CHQ)}" placeholder="Search or start a new chat" aria-label="Search chats and people" autocomplete="off"></div><div class="wa-chips">${[["all","All"],["unread","Unread"],["groups","Groups"]].map(([k,l])=>`<button data-chf="${k}" aria-pressed="${CHF===k}">${l}</button>`).join("")}</div><div class="wa-list" id="walist">${sideListHtml()}</div></aside>`;
/* ---- conversation pane ---- */
const localMin=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4+6e4).toISOString().slice(0,16);
function composerHtml(ext,canPost){
 if(ext){const tp=S.cfg.lists.templates;return `<form data-f="rpl" class="rpl wa-comp"><select data-mf="ch" aria-label="Channel">${opts([["sms","SMS"],["email","Email"]],MC.ch)}</select><select data-mtpl aria-label="Template"><option value="">Template…</option>${tp.map((t,i)=>`<option value="${i}">${esc(t[0])}</option>`).join("")}</select><textarea name="text" rows="1" placeholder="Type a message to the visitor" aria-label="Message">${esc(DRAFT)}</textarea><button class="btn sendb" aria-label="Send">${ICSEND}</button></form><div class="s" style="padding:0 12px 8px">Goes out through your device's SMS or mail app; delivery is not tracked.</div>`}
 if(!canPost)return '<div class="s" style="padding:12px">Only people with the “Post in the All staff channel” permission can post here.</div>';
 const rq=RP&&S.chat.find(x=>x.id===RP),sch=SCH.open&&SCH.at;
 return `${rq?`<div class="rbar"><div><b>${who(rq)}</b><span>${esc(mPreview(rq).slice(0,90))}</span></div><button type="button" data-rcancel aria-label="Cancel reply">✕</button></div>`:""}
 ${PEND.length?`<div class="pend">${PEND.map((f,i)=>`<span class="chip"><span class="fi">${fIcon(f.name)}</span> ${esc(f.name)} <small>${fSize(f.size)}</small><button type="button" data-rmf="${i}" aria-label="Remove ${esc(f.name)}">✕</button></span>`).join("")}</div>`:""}
 ${SCH.open?`<div class="schbar"><label>Send later<input type="datetime-local" data-schat value="${esc(SCH.at)}" min="${localMin()}"></label><div class="acts"><button type="button" class="btn sm ghost" data-schq="60">In 1 hour</button><button type="button" class="btn sm ghost" data-schq="tom">Tomorrow 08:00</button><button type="button" class="btn sm del" data-schx>Cancel</button></div><div class="s">The app delivers it, so it must be open on a device at that time (it catches up when next opened).</div></div>`:""}
 <form data-f="rpl" class="rpl wa-comp"><button type="button" class="icb" data-attach aria-label="Attach files">${ICPIN}</button><input type="file" id="wafile" multiple hidden><button type="button" class="icb ${SCH.open?"on":""}" data-schtoggle aria-label="Schedule message" aria-pressed="${SCH.open}">${ICCLK}</button><textarea name="text" rows="1" placeholder="Type a message" aria-label="Message">${esc(DRAFT)}</textarea><button class="btn sendb" aria-label="${sch?"Schedule message":"Send message"}">${sch?ICCLK:ICSEND}</button></form>`}
function threadView(){const E=myEps(),grp=thr.startsWith("g:"),ext=thr.startsWith("x:"),id=me().id;
 const ms=S.chat.filter(m=>m.tid===thr&&(!m.sched||m.fuid===id)&&(grp?inGroup(m.to):ext?true:(E.has(m.from)||E.has(m.to)))).sort((a,b)=>(a.sched||a.at).localeCompare(b.sched||b.at));
 if(!ext)markRead(thr);const title=threadName(thr),u=(!grp&&!ext)?userOf(otherEp(thr)):null,sub=grp?groupMembers(thr).length+" members":ext?"SMS / email":u?(RN[u.role]||u.role):"Branch front desk";
 const canPost=!ext&&(thr!=="g:all"||can("post_all_staff"));let last="";
 const items=ms.map(m=>{const dl=dayLabel(m.sched||m.at),sep=dl!==last?(last=dl,`<div class="dsep"><span>${dl}</span></div>`):"";return sep+bubble(m)}).join("");
 return `<div class="chead"><button class="icb back" data-back aria-label="Back to chats">${ICH}</button><button class="icb chtog2" data-chtoggle aria-label="Show chat list" aria-expanded="${!CHC}">${ICH}</button><div class="av2 ${grp?"grp":""}">${grp?"#":esc((title||"?")[0])}</div><div><b>${esc(title)}</b><div class="s">${esc(sub)}</div></div></div><div class="thread ${mySide()==="left"?"mel":"mer"}">${items||'<div class="empty">No messages yet. Say hello.</div>'}</div>${composerHtml(ext,canPost)}`}
const emptyMain=()=>`<div class="wa-empty"><button class="icb chtog2" data-chtoggle aria-label="Show chat list" aria-expanded="${!CHC}">${ICH}</button><div class="big">💬</div><h2>${esc(S.cfg.name)} Messages</h2><p>Select a chat or a person on the left to start messaging.</p></div>`;
function readView(){const all=can("view_reports")||can("view_all_hosts"),L=S.chat.filter(m=>m.k==="app"&&!m.sched&&(all?chatInScope(m):(m.fuid===me().id||myEps().has(m.from)))).sort((a,b)=>b.at.localeCompare(a.at)),R2=L.map(m=>({m,r:mRead(m)})),rd=R2.filter(x=>x.r.read),tr=rd.map(x=>new Date(x.r.at)-new Date(x.m.at)),pd=R2.length-rd.length,mine=m=>m.fuid===me().id||myEps().has(m.to)||(isGrp(m)&&inGroup(m.to));
 return `<div class="grid"><div class="stat"><b>${L.length}</b><span>Messages sent</span></div><div class="stat"><b>${rd.length}</b><span>Fully read</span></div><div class="stat"><b>${pd}</b><span>Pending</span></div><div class="stat"><b>${tr.length?mGap(tr.reduce((a,b)=>a+b,0)/tr.length):"–"}</b><span>Average time to read</span></div></div>
 <section class="card"><h2>Read report${all?"":" (your messages)"}</h2><div class="scroll"><table><tr><th>Sent</th><th>From</th><th>To</th><th>Message</th><th>Status</th><th>Read at</th><th>Time to read</th></tr>${R2.slice(0,200).map(({m,r})=>`<tr><td>${mStamp(m.at)}</td><td>${esc(m.fname)}</td><td>${esc(m.tname||epName(m.to))}</td><td>${mine(m)?esc(mPreview(m).slice(0,50)):"<i>Private message</i>"}</td><td>${r.read?'<span class="tag ok">Read</span>':r.group&&r.n?`<span class="tag high">Read by ${r.n} of ${r.of}</span>`:Date.now()-new Date(m.at)>18e5?'<span class="tag over">Pending 30+ min</span>':'<span class="tag high">Pending</span>'}</td><td>${r.at?mStamp(r.at):"–"}</td><td>${r.read?mGap(new Date(r.at)-new Date(m.at)):"waiting "+mGap(Date.now()-new Date(m.at))}</td></tr>`).join("")||'<tr><td colspan="7" class="empty">No in-app messages yet.</td></tr>'}</table></div></section>`}
V.messages=()=>{deliverDue();if(!can("view_messenger"))return `<h1>Messages</h1><div class="empty">You don’t have access to chat.</div>`;
 const tabs=`<div class="chips msgtabs"><button data-mt="chats" aria-pressed="${MT==="chats"}">Chats</button><button data-mt="report" aria-pressed="${MT==="report"}">Read report</button></div>`;
 if(MT==="report")return tabs+readView();
 return `${tabs}<div class="wa${thr?" open":""}${CHC?" sidec":""}">${sideHtml()}<div class="wa-main">${thr?threadView():emptyMain()}</div></div>`};
/* ---- Reception: visits or calls ---- */
V.reception=()=>{if(!can("view_messages")){RM="visit";return recVisit()}const pc=S.messages.filter(m=>!m.ret).length,chips=`<div class="chips seg"><button data-rm="visit" aria-pressed="${RM==="visit"}">Log a visit</button><button data-rm="calls" aria-pressed="${RM==="calls"}">Log a call${pc?" ("+pc+")":""}</button></div>`;
 return RM==="calls"?`<h1>Reception</h1><p class="sub">Log calls from outside callers and track callbacks.</p>${chips}`+callLog().replace(/^<h1>.*?<\/h1><p class="sub">.*?<\/p>/,""):recVisit().replace(/^(<h1>.*?<\/h1><p class="sub">.*?<\/p>)/,"$1"+chips)};
const openChat=t=>{MT="chats";thr=t;RP=null;DRAFT="";PEND=[];SCH={open:false,at:""}};
function afterRender(){if(view==="messages"&&thr&&MT==="chats"){const t=document.querySelector(".thread");if(t)t.scrollTop=t.scrollHeight;if(RP){const i=document.querySelector(".wa-comp textarea");if(i)i.focus()}}loadImgs()}
async function loadImgs(){for(const im of document.querySelectorAll("img[data-fid]:not([src])")){const b=await getFile(im.dataset.fid);if(b)im.src=URL.createObjectURL(b);else im.alt+=" (unavailable)"}}
async function openFile(id,name,dl){const b=await getFile(id);if(!b){toast("That file is no longer available.","bad");return}const u=URL.createObjectURL(b);if(dl){const a=document.createElement("a");a.href=u;a.download=name||"file";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}else{try{window.open(u,"_blank")}catch(e){}}}
/* ---- events ---- */
document.addEventListener("click",e=>{const T=e.target,c=s=>T.closest(s);
 let x;
 if(x=c("[data-navtoggle]")){NAVC=!NAVC;try{localStorage.setItem("efd-navc",NAVC?"1":"0")}catch(z){}document.body.classList.toggle("navc",NAVC);x.setAttribute("aria-expanded",String(!NAVC));return}
 if(c("[data-chtoggle]")){CHC=!CHC;try{localStorage.setItem("efd-chc",CHC?"1":"0")}catch(z){}render();return}
 if(x=c("[data-rm]")){RM=x.dataset.rm;render();return}
 if(x=c("[data-jump]")){const el=document.getElementById("m-"+x.dataset.jump);if(el){el.scrollIntoView({block:"center",behavior:"smooth"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}else toast("The original message is no longer available.");return}
 if(x=c("[data-rep]")){RP=x.dataset.rep;render();return}
 if(c("[data-rcancel]")){RP=null;render();return}
 if(x=c("[data-dl]")){openFile(x.dataset.dl,x.dataset.name,true);return}
 if(x=c("img[data-fid]")){openFile(x.dataset.fid,x.alt,false);return}
 if(c("[data-attach]")){const f=document.getElementById("wafile");if(f)f.click();return}
 if(x=c("[data-rmf]")){PEND.splice(+x.dataset.rmf,1);render();return}
 if(c("[data-schtoggle]")){SCH.open=!SCH.open;if(!SCH.open)SCH.at="";render();return}
 if(c("[data-schx]")){SCH={open:false,at:""};render();return}
 if(x=c("[data-schq]")){const d=new Date();if(x.dataset.schq==="tom"){d.setDate(d.getDate()+1);d.setHours(8,0,0,0)}else d.setMinutes(d.getMinutes()+60);SCH.at=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,16);render();return}
 if(x=c("[data-sendnow]")){const m=S.chat.find(y=>y.id===x.dataset.sendnow);if(m&&m.sched){delete m.sched;m.at=iso();save();render();toast("Sent","ok")}return}
 if(x=c("[data-cancelsch]")){const i=S.chat.findIndex(y=>y.id===x.dataset.cancelsch);if(i>=0&&S.chat[i].sched){S.chat.splice(i,1);save();render();toast("Scheduled message cancelled")}return}
 if(x=c("[data-chf]")){CHF=x.dataset.chf;render();return}
 if(x=c("[data-mt]")){MT=x.dataset.mt;thr=null;RP=null;render();return}
 if(c("[data-back]")){thr=null;RP=null;render();return}
 if(x=c("[data-thr]")){if(x.dataset.thr!==thr){thr=x.dataset.thr;RP=null;DRAFT="";PEND=[];SCH={open:false,at:""}}render();return}
 const s=c("[data-sel]");if(s&&view==="messages"&&!c("button")&&!c("img")){const was=s.classList.contains("sel");document.querySelectorAll(".bub.sel").forEach(y=>{y.classList.remove("sel");const a=y.querySelector(".bact");if(a)a.remove()});if(!was&&s.dataset.k==="app"&&!s.classList.contains("pend")){s.classList.add("sel");s.insertAdjacentHTML("beforeend",`<button type="button" class="btn sm ghost bact" data-rep="${s.dataset.sel}">↩ Reply</button>`)}}});
document.addEventListener("dblclick",e=>{const s=e.target.closest("[data-sel]");if(s&&view==="messages"&&s.dataset.k==="app"&&!s.classList.contains("pend")){RP=s.dataset.sel;render()}});
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset&&t.id!=="wafile")return;
 if(t.id==="wafile"){const bad=[];for(const f of t.files){if(f.size>MAXF){bad.push(f.name+" is over "+fSize(MAXF));continue}if(PEND.length>=MAXN){bad.push("At most "+MAXN+" files per message");break}PEND.push(f)}if(bad.length)toast(bad.join("; "),"bad",6000);t.value="";render();return}
 if(t.dataset.mf){MC.ch=t.value;render()}
 else if("schat"in t.dataset){SCH.at=t.value;render()}
 else if("mtpl"in t.dataset&&t.value!==""){const v=RAW(S).visitors.find(y=>"x:v:"+y.id===thr);if(v){DRAFT=S.cfg.lists.templates[+t.value][1].replace("{name}",v.name).replace("{host}",hnAll(v.hostId)).replace("{time}",v.time);render()}}});
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset)return;if("chs"in t.dataset){CHQ=t.value;const l=document.getElementById("walist");if(l)l.innerHTML=sideListHtml();return}
 if(t.name==="text"&&t.closest&&t.closest(".wa-comp")){DRAFT=t.value;t.style.height="auto";t.style.height=Math.min(120,t.scrollHeight)+"px"}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.matches&&e.target.matches(".wa-comp textarea")){e.preventDefault();const f=e.target.form;if(f&&f.requestSubmit)f.requestSubmit()}});
document.addEventListener("submit",async e=>{const f=e.target;if(f.dataset.f!=="rpl")return;e.preventDefault();if(!can("view_messenger")||!thr)return;
 const ta=f.querySelector("[name=text]"),text=(ta.value||"").trim(),files=PEND.slice(),E=myEps(),u=me(),grp=thr.startsWith("g:"),ext=thr.startsWith("x:");
 if(!text&&!files.length)return;
 if(ext){if(!can("send_visitor_messages")){toast("You don’t have permission to message visitors.","bad");return}const v=RAW(S).visitors.find(y=>"x:v:"+y.id===thr),ch=MC.ch;if(!v)return;const c=ch==="email"?v.em:v.ph;if(!c){toast(v.name+" has no "+(ch==="email"?"email address":"phone number")+" on file.","bad");return}
  S.chat.unshift({id:uid(),fuid:u.id,fname:u.name,text,at:iso(),from:meEp(),k:ch,to:"v:"+v.id,tname:v.name,contact:c,tid:thr});lg(v,ch+" message sent");
  const href=ch==="email"?`mailto:${c}?subject=${encodeURIComponent("Your visit")}&body=${encodeURIComponent(text)}`:`sms:${c}?body=${encodeURIComponent(text)}`;toast("Logged. Opening your "+(ch==="email"?"mail":"SMS")+" app…","ok");setTimeout(()=>{location.href=href},400);DRAFT="";save();render();return}
 let sched=null;if(SCH.open){if(!SCH.at){toast("Choose when to send the message.","bad");return}const d=new Date(SCH.at);if(isNaN(d)||d.getTime()<Date.now()+30000){toast("Pick a time in the future.","bad");return}sched=d.toISOString()}
 const to=grp?thr:otherEp(thr);if(grp){if(!inGroup(to))return toast("You are not a member of that group.","bad");if(to==="g:all"&&!can("post_all_staff"))return toast("You don’t have permission to post to All staff.","bad")}else{if(E.has(to))return toast("You can’t message yourself.","bad");if(to.startsWith("u:")&&!userOf(to))return toast("That account no longer exists.","bad")}
 const fm=[];for(const fl of files){const fid=uid()+uid();await putFile(fid,fl);fm.push({id:fid,name:fl.name,type:fl.type||"application/octet-stream",size:fl.size})}
 const from=grp?meEp():(thr.split("|").find(y=>E.has(y)&&y!==to)||meEp()),m={id:uid(),k:"app",fuid:u.id,fname:u.name,from,to,tname:epName(to),text,at:iso(),tid:thr};if(grp)m.reads={};else{m.readAt=null;m.readBy=null}if(fm.length)m.files=fm;if(RP)m.re=RP;if(sched)m.sched=sched;
 S.chat.unshift(m);if(!sched){if(to.startsWith("desk:"))notify(null,`Message from ${u.name}: ${mPreview(m).slice(0,80)}`,"msg",to.slice(5));else if(to.startsWith("h:"))notify(to.slice(2),`Message from ${u.name}: ${mPreview(m).slice(0,80)}`,"msg")}
 DRAFT="";PEND=[];SCH={open:false,at:""};RP=null;save();render();if(sched)toast("Scheduled for "+mStamp(sched),"ok")});
setInterval(()=>{if(S.me){try{if(deliverDue()&&view==="messages"){const a=document.activeElement;if(!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()}}catch(x){}}},15000);
function seedChat(){const ago=m=>new Date(Date.now()-m*6e4).toISOString(),tid=["desk:b1","h:h2"].sort().join("|"),t2=["desk:b1","h:h1"].sort().join("|"),dm=["u:u2","u:u3"].sort().join("|"),a=uid(),b=uid();
 return[{id:a,k:"app",from:"desk:b1",fuid:"u2",fname:"Akua Boadu",to:"h:h2",tname:"Efua Mensah-Quartey",text:"Nana Yaa Frimpong from Ecobank Ghana is in the lobby for you.",at:ago(9),readAt:ago(7),readBy:"Efua Mensah-Quartey",tid},
 {id:b,k:"app",from:"h:h2",fuid:"u5",fname:"Efua Mensah-Quartey",to:"desk:b1",tname:"Front desk",text:"Thank you. Please offer her tea; I will be with her in 10 minutes.",at:ago(6),readAt:null,readBy:null,tid,re:a},
 {id:uid(),k:"app",from:"desk:b1",fuid:"u3",fname:"Naa Adjeley Lamptey",to:"h:h1",tname:"Dr. Kwabena Osei-Bonsu",text:"Reminder: the Chamber of Commerce luncheon at Labadi starts at 1 pm.",at:ago(40),readAt:null,readBy:null,tid:t2},
 {id:uid(),k:"app",from:"u:u3",fuid:"u3",fname:"Naa Adjeley Lamptey",to:"u:u2",tname:"Akua Boadu",text:"Akua, please prepare visitor badges for the 2 pm delegation.",at:ago(50),readAt:null,readBy:null,tid:dm},
 {id:uid(),k:"app",from:"u:u2",fuid:"u2",fname:"Akua Boadu",to:"u:u3",tname:"Naa Adjeley Lamptey",text:"Done. The badges are at the desk.",at:ago(30),readAt:ago(25),readBy:"Naa Adjeley Lamptey",tid:dm},
 {id:uid(),k:"app",from:"u:u1",fuid:"u1",fname:"Selasi Agbeko",to:"g:all",tname:"All staff",text:"Reminder: system maintenance on Saturday at 8 pm. Please sign out before leaving.",at:ago(120),reads:{u2:ago(100),u3:ago(90)},tid:"g:all"}]}
