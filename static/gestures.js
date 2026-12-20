// Keep long presses on game controls from invoking native selection or
// dragging. Editors and the one-time login code retain the system menu.
const html=document.documentElement;
const writing='textarea,input:not([type="range"]),[contenteditable="true"],#accessCode';
function enable(){
 if(html.hasAttribute('data-touch-guard'))return;
 html.setAttribute('data-touch-guard','');
 for(const type of ['selectstart','dragstart','contextmenu']){
    document.addEventListener(type,e=>{
       const target=e.target.nodeType===1?e.target:e.target.parentElement;
       if(target?.closest(writing)||e.pointerType==='mouse'&&type==='contextmenu')return;
       e.preventDefault()
    },{capture:true,passive:false})
 }
}
if(navigator.maxTouchPoints){
 if(matchMedia('(pointer:coarse),(hover:none)').matches)enable();
 else{
   const begin=e=>{
     if(e.pointerType!=='touch')return;
     enable();document.removeEventListener('pointerdown',begin,true)
   };
   document.addEventListener('pointerdown',begin,{capture:true,passive:true})
 }
}
