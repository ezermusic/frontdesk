/* Storage (IndexedDB, unlimited-scale), cross-tab sync and start-up */
const DBN="efd-db";let _db=null,_t=null,REV=0;const bc=typeof BroadcastChannel!=="undefined"?new BroadcastChannel("efd"):null;
function idb(){return _db||(_db=new Promise((res,rej)=>{if(typeof indexedDB==="undefined")return rej(new Error("no idb"));const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function dbLoad(){try{const db=await idb(),v=await new Promise((res,rej)=>{const q=db.transaction("kv").objectStore("kv").get(K);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});if(v)return v}catch(e){}try{const r=localStorage.getItem(K);if(r)return JSON.parse(r)}catch(e){}return null}
function save(){REV++;clearTimeout(_t);_t=setTimeout(flush,250)}
async function flush(){try{const db=await idb();await new Promise((res,rej)=>{const tx=db.transaction("kv","readwrite");tx.objectStore("kv").put(RAW(S),K);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});try{localStorage.removeItem(K)}catch(e){}}catch(e){try{localStorage.setItem(K,JSON.stringify(RAW(S)))}catch(x){toast("Storage is full. Export your data and clear old records.","bad",8000)}}if(bc)bc.postMessage(REV)}
addEventListener("pagehide",()=>{if(_t){clearTimeout(_t);flush()}});
function applyRemote(n){const me0=S.me,b=myNotes().filter(x=>!x.read).length,u0=msgUnread();S=migrate(n);S.me=me0;if(!me0)return;const un=myNotes().filter(x=>!x.read),mu=msgUnread();
 if(mu>u0){const m=myUnread().sort((a,c)=>c.at.localeCompare(a.at))[0];alertUser("New message",(m?m.fname+": "+mPreview(m).slice(0,80):"You have a new message"),"msg");toast(m?m.fname+": "+mPreview(m).slice(0,60):"New message","ok",6000)}
 else if(un.length>b){alertUser("New notification",un[0].text,"alert");toast(un[0].text,"ok",6000)}
 const a=document.activeElement;if(!sig&&!acct&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()}
if(bc)bc.onmessage=async()=>{const n=await dbLoad();if(n)applyRemote(n)};
/* alert sounds: in-page chime plus the system notification (which plays the OS default sound) */
let AC=null;const SND={on:(()=>{try{return localStorage.getItem("efd-snd")!=="0"}catch(e){return true}})()};
function unlockAudio(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}}
function askNotif(){try{if("Notification"in window&&Notification.permission==="default")Notification.requestPermission()}catch(e){}}
function chime(kind){if(!SND.on)return;try{unlockAudio();if(!AC)return;const t=AC.currentTime,tones=kind==="msg"?[[880,0],[1175,.15]]:[[660,0],[880,.17],[660,.34]];tones.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.3,t+d+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d+.3);o.connect(g);g.connect(AC.destination);o.start(t+d);o.stop(t+d+.32)})}catch(e){}}
function alertUser(title,body,kind){chime(kind);if(navigator.vibrate)try{navigator.vibrate(150)}catch(e){}try{if(SND.on&&"Notification"in window&&Notification.permission==="granted"&&document.hidden)new Notification(title,{body,icon:"icon.svg",silent:false,tag:"efd-"+kind})}catch(e){}}
document.addEventListener("pointerdown",unlockAudio);
document.addEventListener("click",e=>{if(!e.target.closest("[data-snd]"))return;SND.on=!SND.on;try{localStorage.setItem("efd-snd",SND.on?"1":"0")}catch(x){}if(SND.on){chime("msg");askNotif()}render()});
let lastAl=null;setInterval(()=>{if(!S.me)return;try{const n=alerts(me().hostId||undefined).length;if(lastAl!==null&&n>lastAl)alertUser("Attention needed","A visitor needs attention.","alert");lastAl=n}catch(e){}},30000);
async function boot(){const st=await dbLoad();if(st)S=migrate(st);else seedBranches(RAW(S));for(const u of S.users)if(u.pw0){u.salt=uid();u.pwd=await hash(u.salt+u.pw0);delete u.pw0}
 if(!st&&!S.chat.length)S.chat=seedChat();
 $("#demo").innerHTML=DEMO.map(([u,p,r,n])=>`<button type="button" data-demo="${u}|${p}">${n}<span>${r} · ${u}</span></button>`).join("");
 const s=getSess();S.me=S.users.some(u=>u.id===s)?s:null;CB=(()=>{try{return sessionStorage.getItem("efd-cb")}catch(e){return null}})()||(S.me?myBr()[0]:CB)||DEFB;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 try{deliverDue()}catch(e){}await flush();render();if(!S.me)$("#un").focus()}
boot();
