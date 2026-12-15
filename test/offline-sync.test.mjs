import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

test('updating either worker preserves the other game and unrelated caches',async()=>{
  const names=new Set(['astro-kitty-offline-v45-sounds','astro-kitty-offline-v43-real','unrelated']);
  const caches={keys:async()=>[...names],delete:async key=>names.delete(key)};
  async function activate(path){
    const handlers={};
    const self={addEventListener:(type,fn)=>{handlers[type]=fn;},clients:{claim(){}}};
    const worker=await readFile(new URL(path,import.meta.url),'utf8');
    const {current,files}=runInNewContext(worker+'\n({current:CACHE,files:FILES})',{caches,self});
    const urls=files.map(file=>new URL(file,new URL(path,import.meta.url)).href);
    assert.equal(new Set(urls).size,urls.length,'duplicate URLs break cache.addAll during installation');
    names.add(current);
    await handlers.activate({waitUntil:promise=>promise});
    return current;
  }
  const main=await activate('../dist/sw.js');
  assert.deepEqual(names,new Set([main,'astro-kitty-offline-v43-real','unrelated']));
  const world=await activate('../dist/world/sw.js');
  assert.notEqual(main,world);
  assert.deepEqual(names,new Set([main,world,'unrelated']));
  await activate('../dist/sw.js');
  assert.deepEqual(names,new Set([main,world,'unrelated']));
});

const queueKey='astro-kitty-online-queue-v1';
const path='/api/quizzes/academy/submit';
const body={answers:{q1:true}};
let page=0;
async function openPage(t){
  const storage=new Map([['astro-kitty-api-base','""']]);
  const events={};
  const posts=[];
  const server={up:true,registerStatus:200,submit:()=>Response.json({saved:true})};
  const globals={
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
    window:{addEventListener:(type,fn)=>{events[type]=fn;}},
    fetch:async(url,options)=>{
      if(!server.up)throw new TypeError('offline');
      if(url==='/api/health')return Response.json({ok:true});
      if(url==='/api/players')return Response.json({token:'test',player:{}},{status:server.registerStatus});
      if(url==='/api/players/me')return Response.json({});
      posts.push({url,token:options.headers.Authorization,body:JSON.parse(options.body)});
      return server.submit();
    },
  };
  for(const [key,value] of Object.entries(globals)){
    const previous=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>{
      if(previous)Object.defineProperty(globalThis,key,previous);
      else delete globalThis[key];
    });
  }
  const online=await import(`../dist/online.js?page=${++page}`);
  return {online,server,events,posts,pending:()=>online.readJSON(queueKey,[])};
}

test('a first-time offline player reconnects and sends a score without visiting the hub',async t=>{
  const {online,server,events,posts,pending}=await openPage(t);
  server.up=false;
  assert.equal(await online.submit(path,body),null);
  assert.equal(pending().length,1);
  server.up=true;
  await events.online();
  assert.deepEqual(posts,[{url:path,token:'Bearer test',body}]);
  assert.deepEqual(pending(),[]);
});

test('overlapping syncs send a legacy score once and keep new attempts made during sync',async t=>{
  const {online,server,posts,pending}=await openPage(t);
  online.writeJSON(queueKey,[{path,body}]);
  server.submit=()=>{
    online.queue(path,body);
    return Response.json({saved:true});
  };
  await Promise.all([online.flushQueue(),online.flushQueue()]);
  assert.equal(posts.length,1);
  assert.equal(pending().length,1);
  server.submit=()=>Response.json({saved:true});
  assert.equal(await online.flushQueue(),1);
  assert.equal(posts.length,2);
  assert.deepEqual(pending(),[]);
});

test('failed registration and temporary submission errors preserve scores for retry',async t=>{
  const {online,server,pending}=await openPage(t);
  online.queue(path,body);
  server.registerStatus=503;
  assert.equal(await online.flushQueue(),0);
  assert.equal(pending().length,1);
  server.registerStatus=200;
  server.submit=()=>new Response(null,{status:429});
  assert.equal(await online.flushQueue(),0);
  assert.equal(pending().length,1);
  server.submit=()=>Response.json({saved:true});
  assert.equal(await online.flushQueue(),1);
  assert.deepEqual(pending(),[]);
});
