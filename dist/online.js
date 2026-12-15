// Shared helpers for the online features: finding the API, the player's kitty name,
// and a small queue so scores earned offline are sent when the connection comes back.
const STORE='astro-kitty-online-v1';
const QUEUE='astro-kitty-online-queue-v1';

export function readJSON(key,fallback){try{const v=JSON.parse(localStorage.getItem(key)??'null');return v??fallback;}catch{return fallback;}}
export function writeJSON(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}

// The in-game 'reduce motion' switch also calms the hub pages.
if(typeof document!=='undefined')document.body?.classList.toggle('reduce-motion',readJSON('astro-kitty-profile-v1',{}).reduceMotion===true);
export function lang(){const p=readJSON('astro-kitty-profile-v1',{});return p.language==='bn'?'bn':'en';}
export const pick=(text)=>text&&typeof text==='object'?(text[lang()]??text.en):text;
export function escapeHTML(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

let configPromise;
async function config(){
  // data/online-config.json can point the game at a backend on another host, e.g. Render.
  configPromise??=fetch('./data/online-config.json').then(r=>r.ok?r.json():{}).catch(()=>({}));
  return configPromise;
}
export async function apiBase(){
  const override=readJSON('astro-kitty-api-base',null);
  if(typeof override==='string')return override.replace(/\/$/,'');
  const c=await config();return String(c.apiBase??'').replace(/\/$/,'');
}

let healthPromise;
export function online(){
  healthPromise??=(async()=>{
    try{
      const base=await apiBase();
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),4000);
      try{
        const r=await fetch(`${base}/api/health`,{signal:ctrl.signal});
        return r.ok?await r.json():null;
      }finally{clearTimeout(timer);}
    }catch{return null;}
  })();
  return healthPromise;
}

export function me(){return readJSON(STORE,{});}
export async function api(path,{method='GET',body,auth=true,raw=false}={}){
  const base=await apiBase();
  const headers={};
  if(body!==undefined)headers['Content-Type']='application/json';
  const token=me().token;
  if(auth&&token)headers.Authorization=`Bearer ${token}`;
  const r=await fetch(`${base}${path}`,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
  if(raw)return r;
  const data=await r.json().catch(()=>({}));
  if(!r.ok){const err=new Error(typeof data.detail==='string'?data.detail:data.detail?.message??`HTTP ${r.status}`);err.status=r.status;err.detail=data.detail;throw err;}
  return data;
}

// Joining needs no personal details: the server gives a generated kitty name.
let playerPromise;
export function ensurePlayer(classCode=null){
  playerPromise??=loadPlayer(classCode).finally(()=>{playerPromise=null;});
  return playerPromise;
}
async function loadPlayer(classCode){
  if(!(await online()))return null;
  const saved=me();
  if(saved.token){
    try{const player=await api('/api/players/me');writeJSON(STORE,{...saved,player});return player;}
    catch(err){if(err.status!==401)return saved.player??null;}
  }
  const data=await api('/api/players',{method:'POST',body:{class_code:classCode},auth:false});
  writeJSON(STORE,{token:data.token,player:data.player});
  return data.player;
}
export async function joinClass(code){
  await ensurePlayer();
  const player=await api('/api/players/me/class',{method:'POST',body:{class_code:code}});
  writeJSON(STORE,{...me(),player});return player;
}

// Keep separate attempts distinct even when their answers are identical.
function attemptId(){
  return crypto.getRandomValues(new Uint32Array(4)).join('-');
}
export function queue(path,body){
  const pending=readJSON(QUEUE,[]);
  pending.push({id:attemptId(),path,body});
  writeJSON(QUEUE,pending.slice(-50));
}

async function sendPending(){
  if(!readJSON(QUEUE,[]).length || !(await online()))return 0;
  if(!me().token){
    try{await ensurePlayer();}catch{return 0;}
    if(!me().token)return 0;
  }

  const pending=readJSON(QUEUE,[]);
  // Upgrade scores saved by older versions before the first network request.
  if(pending.some(item=>!item.id)){
    for(const item of pending)item.id??=attemptId();
    writeJSON(QUEUE,pending);
  }
  let sent=0;
  for(const item of pending){
    try{
      await api(item.path,{method:'POST',body:item.body});
      sent++;
    }catch(err){
      if(!err.status || err.status===401 || err.status===408 || err.status===429 || err.status>=500)break;
      // Discard permanently rejected attempts, such as an expired daily challenge.
    }
    // A new score may have been queued while the request was in flight.
    const current=readJSON(QUEUE,[]);
    writeJSON(QUEUE,current.filter(entry=>entry.id!==item.id));
  }
  return sent;
}

let flushPromise;
export function flushQueue(){
  // Share a running sync on this page and serialize tabs sharing localStorage.
  if(!flushPromise){
    const locks=globalThis.navigator?.locks;
    const work=locks ? locks.request(QUEUE,sendPending).catch(()=>0) : sendPending();
    flushPromise=work.finally(()=>{flushPromise=null;});
  }
  return flushPromise;
}
export async function submit(path,body){
  if(await online()){try{await ensurePlayer();return await api(path,{method:'POST',body});}catch(err){if(err.status&&err.status<500)throw err;}}
  queue(path,body);return null;
}

export function speak(text){
  const p=readJSON('astro-kitty-profile-v1',{});
  if(p.voice===false||!('speechSynthesis' in window))return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=/[ঀ-৿]/.test(text)?'bn-BD':'en-US';u.rate=.95;u.pitch=1.15;speechSynthesis.speak(u);}catch{}
}

const soundIsOn=()=>{try{return localStorage.getItem('astro-kitty-sound-v3')!=='off';}catch{return true;}};
const speaker=on=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m11 4-6 5H2v6h3l6 5Z"/>${on?'<path d="M15 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/>':'<path d="m16 9 6 6m0-6-6 6"/>'}</svg>`;
export function topBar(title){
  const on=soundIsOn(),bn=lang()==='bn';
  return `<header class="hub-top"><a class="hub-brand" href="./">🐱 astro kitty</a><nav><button type="button" class="sound-toggle" data-sound="none" data-sound-toggle aria-pressed="${on}" aria-label="${bn?'শব্দ':'Sound'}" title="${bn?'শব্দ চালু/বন্ধ':'Sound on/off'}">${speaker(on)}</button><a href="./hub.html">${bn?'মিশন হাব':'Mission Hub'}</a></nav></header><h1 class="hub-title">${escapeHTML(title)}</h1>`;
}
// One sound switch for clicks, game sounds and Dhrubo's voice (shared with the main game).
if(typeof document!=='undefined')document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-sound-toggle]');if(!b)return;
  const on=!soundIsOn();
  try{localStorage.setItem('astro-kitty-sound-v3',on?'on':'off');const p=readJSON('astro-kitty-profile-v1',{});writeJSON('astro-kitty-profile-v1',{...p,voice:on,captions:true});}catch{}
  for(const t of document.querySelectorAll('[data-sound-toggle]')){t.setAttribute('aria-pressed',String(on));t.innerHTML=speaker(on);}
  if(on)globalThis.astroSound?.play('toggle-switch-on');else try{speechSynthesis.cancel();}catch{}
});
window.addEventListener('online',()=>{healthPromise=null;return flushQueue();});
if(readJSON(QUEUE,[]).length)flushQueue();
