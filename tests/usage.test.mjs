import {test} from 'node:test'
import assert from 'node:assert/strict'
import {trackPlay} from '../src/game/usage.js'

function browser(){
 const win=new EventTarget()
 const doc=new EventTarget()
 const requests=[]
 const jobs=new Map()
 let counter=0,closed=0
 Object.assign(win,{document:doc,parent:{},navigator:{onLine:true},fieldAccount:'visitor',
   crypto:{getRandomValues:b=>b.fill(23)},
   setInterval:(f,d)=>{assert.equal(d,15000);jobs.set(++counter,f);return counter},
   clearInterval:n=>jobs.delete(n),
   leaveWorld(){closed++},
   fetch(path,options){requests.push([path,options]);return Promise.resolve({ok:true})}})
 return {win,doc,requests,jobs,closed:()=>closed}
}

test('only visible, running play time is reported and leaving closes the interval',()=>{
 const {win,doc,requests,jobs,closed}=browser()
 const pause=trackPlay(win)
 assert.equal(jobs.size,1)
 for(const f of jobs.values())f()
 pause(true);pause(true)
 assert.equal(jobs.size,0)
 doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'))
 pause(false)
 assert.equal(jobs.size,0)
 doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'))
 win.dispatchEvent(new Event('pagehide'))
 win.dispatchEvent(new Event('pageshow'))
 win.leaveWorld()
 assert.equal(closed(),1)
 win.dispatchEvent(new Event('pagehide'))
 assert.equal(jobs.size,0)
 const calls=requests.map(([path,req])=>{
   assert.equal(path,'/api/playtime')
   assert.equal(req.headers['X-Bird-User'],'visitor')
   const body=JSON.parse(req.body)
   assert.equal(req.keepalive,body.action==='stop')
   assert.deepEqual(Object.keys(body).sort(),['action','seq','tab'])
   return body
 })
 assert.deepEqual(calls.map(v=>v.action),['start','pulse','stop','start','stop','start','stop'])
 assert.deepEqual(calls.map(v=>v.seq),[1,2,3,4,5,6,7])
 assert.equal(new Set(calls.map(v=>v.tab)).size,1)
})

test('disconnected play is never uploaded on reconnection',()=>{
 const {win,jobs,requests}=browser()
 win.parent.fieldDisconnected=true
 const change=trackPlay(win)
 win.dispatchEvent(new Event('online'));change(false)
 assert.equal(requests.length,0)
 assert.equal(jobs.size,0)
})

test('reconnection reopens the clock without claiming time offline',()=>{
 const {win,requests}=browser()
 trackPlay(win)
 win.navigator.onLine=false;win.dispatchEvent(new Event('offline'))
 win.navigator.onLine=true;win.dispatchEvent(new Event('online'))
 win.leaveWorld()
 assert.deepEqual(requests.map(([,req])=>JSON.parse(req.body).action),['start','start','stop'])
})
