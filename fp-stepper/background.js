const dbp=new Promise((resolve,reject)=>{const r=indexedDB.open('fp-stepper',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function state(value){const db=await dbp;return new Promise((resolve,reject)=>{const tx=db.transaction('state',value?'readwrite':'readonly');const s=tx.objectStore('state');const r=value?s.put(value,'current'):s.get('current');tx.oncomplete=()=>resolve(value||r.result||null);tx.onerror=()=>reject(tx.error)})}
let chain=Promise.resolve();
async function next(s){if(s.status!=='running')return;const item=s.items.find(x=>x.status==='pending');if(!item){s.status='finished';await state(s);return}try{await chrome.tabs.update(s.tabId,{url:item.url})}catch(e){s.status='paused';s.error=String(e);await state(s)}}
async function handle(m,sender){let s=await state();if(m.type==='status')return s;
if(m.type==='start'){if(s?.status==='running')throw Error('Сначала остановите текущий сбор');if(!m.items?.length)throw Error('Ссылки не найдены');s={status:'running',tabId:m.tabId,source:m.source,started:new Date().toISOString(),items:m.items.slice(0,40).map(x=>({...x,status:'pending'}))};await state(s);await next(s);return s}
if(!s)throw Error('Нет сессии');
if(m.type==='pause'){s.status='paused';await state(s)}
if(m.type==='resume'){s.tabId=m.tabId;s.status='running';await state(s);await next(s)}
if(m.type==='page'&&sender.tab?.id===s.tabId&&s.status==='running'){if(m.blocked){s.status='paused';s.error='Ограничение доступа или CAPTCHA';await state(s);return s}const item=s.items.find(x=>x.status==='pending');if(item&&new URL(item.url).pathname===new URL(m.url).pathname){item.status=m.data?.title?'completed':'error';item.data=m.data;item.finished=new Date().toISOString();await state(s);await next(s)}else if(item){s.status='paused';s.error='Неожиданный адрес страницы';await state(s)}}return s}
chrome.runtime.onMessage.addListener((m,sender,reply)=>{chain=chain.catch(()=>{}).then(()=>handle(m,sender)).then(s=>reply({ok:true,state:s}),e=>reply({ok:false,error:String(e)}));return true});
