import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Archive} from '../src/game/archive.js'

// A browser can reuse the lobby's ES modules when a different user signs
// in. Exercise the storage fallback without a browser or an IndexedDB mock.
test('local photos and pending writes stay with the account that took them',async t=>{
  const storage={
    setItem(key,value){this[key]=value},
    getItem(key){return this[key]??null},
    removeItem(key){delete this[key]}
  }
  globalThis.localStorage=storage
  globalThis.window={fieldAccount:'first',localStorage:storage}
  t.after(()=>{delete globalThis.localStorage;delete globalThis.window})
  const first=new Archive(true)
  assert.deepEqual(await first.ids(),[])
  window.fieldAccount='second'
  const second=new Archive(true)
  const shot=(id,n)=>({id,title:'夜鹭',body:new Uint8Array([n]).buffer})
  assert.equal(await first.put(shot('001',1)),'localStorage')
  assert.deepEqual(await second.ids(),[])
  assert.equal(await second.put(shot('001',2)),'localStorage')
  assert.deepEqual(await first.ids(),['001'])
  assert.deepEqual(await second.ids(),['001'])
  assert.equal(new Uint8Array((await first.get('001')).body)[0],1)
  assert.equal(new Uint8Array((await second.get('001')).body)[0],2)
  window.fieldAccount='first'
  const again=new Archive(true)
  assert.deepEqual(await again.ids(),['001'])
  assert.equal(new Uint8Array((await again.get('001')).body)[0],1)
})
