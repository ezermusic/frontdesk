/* Storage (IndexedDB, unlimited-scale), cross-tab sync and start-up */
const DBN="efd-db";let _db=null,_t=null,REV=0;const bc=typeof BroadcastChannel!=="undefined"?new BroadcastChannel("efd"):null;
function idb(){return _db||(_db=new Promise((res,rej)=>{if(typeof indexedDB==="undefined")return rej(new Error("no idb"));const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function dbLoad(){try{const db=await idb(),v=await new Promise((res,rej)=>{const q=db.transaction("kv").objectStore("kv").get(K);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});if(v)return v}catch(e){}try{const r=localStorage.getItem(K);if(r)return JSON.parse(r)}catch(e){}return null}
function save(){REV++;clearTimeout(_t);_t=setTimeout(flush,250)}
async function flush(){try{const db=await idb();await new Promise((res,rej)=>{const tx=db.transaction("kv","readwrite");tx.objectStore("kv").put(S,K);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});try{localStorage.removeItem(K)}catch(e){}}catch(e){try{localStorage.setItem(K,JSON.stringify(S))}catch(x){toast("Storage is full. Export your data and clear old records.","bad",8000)}}if(bc)bc.postMessage(REV)}
addEventListener("pagehide",()=>{if(_t){clearTimeout(_t);flush()}});
function applyRemote(n){const me0=S.me,b=myNotes().filter(x=>!x.read).length,u0=msgUnread();S=migrate(n);S.me=me0;if(!me0)return;const un=myNotes().filter(x=>!x.read);if(un.length>b||msgUnread()>u0){toast(un.length>b?un[0].text:"New message","ok",6000);if(navigator.vibrate)navigator.vibrate(150)}
 const a=document.activeElement;if(!sig&&!acct&&!(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))render()}
if(bc)bc.onmessage=async()=>{const n=await dbLoad();if(n)applyRemote(n)};
async function boot(){const st=await dbLoad();if(st)S=migrate(st);for(const u of S.users)if(u.pw0){u.salt=uid();u.pwd=await hash(u.salt+u.pw0);delete u.pw0}
 if(!st&&!S.chat.length)S.chat=seedChat();
 $("#demo").innerHTML=DEMO.map(([u,p,r,n])=>`<button type="button" data-demo="${u}|${p}">${n}<span>${r} · ${u}</span></button>`).join("");
 const s=getSess();S.me=S.users.some(u=>u.id===s)?s:null;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 await flush();render();if(!S.me)$("#un").focus()}
boot();
