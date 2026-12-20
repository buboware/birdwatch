export const PI=Math.PI, TAU=2*PI, rad=PI/180, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, damp=(x,y,d,dt)=>mix(x,y,1-Math.exp(-d*dt));
export function smooth(a,b,x){let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
export function wrap(r){return Math.atan2(Math.sin(r),Math.cos(r))}
export function random(seed){return ()=>{seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}}
