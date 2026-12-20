// This module is shared with the WebGL bundle and command-line scene tests.
// Keep stored species names and camera data independent of the UI language.
export const english=()=>globalThis.BirdLang?.current==='en';
export const tr=key=>globalThis.BirdLang?.tr(key)??key;
export const subjectLabel=key=>globalThis.BirdLang?.subject(key)??key;
export const printLabel=post=>globalThis.BirdLang?.print(post)??post;
export const locale=()=>english()?'en-US':'zh-CN';
export function countLabel(n,zh,one='photo',many=one+'s'){
 const number=Number(n).toLocaleString(locale());
 return number+' '+(english()?(Number(n)===1?one:many):zh)
}
export function exportName(file){
 if(!english())return file;
 return file.replace(/^观鸟模拟器_(.*?)_(?=\d{8}_)/,(_,title)=>'Birdwatching_'+subjectLabel(title)+'_')
   .replace('_热成像_','_Thermal_')
}
