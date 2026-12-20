import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bank, bedW, channel, choose, followReach, ground, level,
  nearestReach, parseSpawn, places, reaches, walkable
} from '../src/topography.js';
import {waterMesh} from '../src/game/waterMesh.js';
import * as atlas from '../static/terrain.js';

test('rivers extend through positive and negative catchments, including distant coordinates',()=>{
  for(const i of [-487,-73,-4,-1,0,1,5,68,391]){
    for(const z of [-8342.51,-197,-4,0,24,92,695,3952.25]){
      const x=channel(z,i),half=bedW(z,i);
      assert.ok(half>0);
      assert.ok(bank(x,z)<=-half+1e-7);
      assert.ok(ground(x,z)<level(z));
      const r=nearestReach(x,z,true);
      assert.equal(r.i,i);
      assert.equal(followReach(r,z+1).cx,channel(z+1,i));
      assert.equal(atlas.ground(x,z),ground(x,z));
      assert.equal(atlas.bank(x,z),bank(x,z));
    }
  }
});
test('sources, forks and cross-catchment streams have wet, reproducible beds',()=>{
  const types=new Set();
  for(let z=-250;z<=460;z+=4.75){
    const rows=reaches(z,-400,400);
    for(const r of rows){
      if(r.bw<.55)continue;
      types.add(r.type);
      assert.ok(ground(r.cx,z)<level(z));
      assert.ok(Math.abs(bank(r.cx,z)+r.bw)<1e-7||bank(r.cx,z)<-r.bw);
      const next=followReach(r,z+.08);
      assert.ok(Number.isFinite(next.cx)&&next.bw>0);
    }
    for(let i=-3;i<=3;i++){
      const x=(i+.5)*142;
      assert.ok(Math.abs(ground(x-.00001,z)-ground(x+.00001,z))<.001);
    }
  }
  assert.deepEqual([...types].sort(),[0,1,2,3]);
});
test('starting in water recovers a walkable bank with the same bearing as the lobby',()=>{
  for(const [i,z] of [[-6,24],[-1,19],[0,24],[1,12],[2,-157],[54,852]]){
    const x=channel(z,i);
    const p=choose(x,z);
    assert.ok(p&&walkable(p.x,p.z));
    assert.deepEqual(parseSpawn(new URLSearchParams({place:'custom',x,z})),p);
    assert.deepEqual(atlas.choose(x,z),p);
  }
  assert.equal(choose(NaN,0),null);
  assert.deepEqual(parseSpawn('?place=custom&x=Infinity&z=0'),places[0]);
});
test('flight and walking meshes keep a single, well-oriented surface where channels overlap',()=>{
  for(const aerial of [false,true]){
    const mesh=waterMesh({aerial,rocks:[]},110,18);
    const {points,indices,flow,bed}=mesh;
    const n=points.length/3;
    assert.ok(n>1000&&indices.length>1000);
    assert.equal(flow.length,4*n);
    assert.equal(bed.length,3*n);
    assert.ok(points.every(Number.isFinite)&&flow.every(Number.isFinite)&&bed.every(Number.isFinite));
    const triangles=new Set();
    for(let i=0;i<indices.length;i+=3){
      const a=indices[i],b=indices[i+1],c=indices[i+2];
      assert.ok(a<n&&b<n&&c<n&&a!==b&&a!==c&&b!==c);
      const x=points[3*a],z=points[3*a+2];
      const normal=(points[3*b+2]-z)*(points[3*c]-x)-(points[3*c+2]-z)*(points[3*b]-x);
      assert.ok(normal>0);
      const key=[a,b,c].sort((p,q)=>p-q).join(',');
      assert.ok(!triangles.has(key));
      triangles.add(key)
    }
  }
});
