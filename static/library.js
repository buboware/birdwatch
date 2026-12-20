import {tr} from './strings.js';
import {Archive} from './local.js';
import {$,icon,modal,panelHeader,empty,state} from './ui.js';
// Read only catalogue keys in the lobby. No game assets for an empty album.
// Each library is tied to the same browser/profile as the in-field shutter.
let checking=false;
export async function previewLibrary(open){
 if(checking||!state.me||state.frame)return;
 const id=state.me.id;
 checking=true;
 const archive=new Archive(true);
 try{
   $('openAlbum').disabled=true;
   const ids=await archive.ids();
   if(state.me?.id!==id||state.frame)return;
   if(ids.length){open();return}
   const unavailable=!archive.db&&!archive.hasLocal;
   modal('panel',panelHeader(tr('我的相册'))+empty(
       unavailable?tr('无法使用本机存储'):tr('还没有照片'),
       unavailable?tr('请允许此站点使用浏览器存储。'):tr('用相机、穿越机或热成像仪按空格拍照。这里会收录当前账号在这台设备上拍的照片。'),'lens')+
       '<div class="buttons pair"><button id="viewPosted" class="lg-button">'+icon('award')+`${tr('我的作品')}</button><button class="lg-button primary" id="goShoot">${tr('进入游戏')}`+icon('arrow')+'</button></div>',
       tr('我的相册'),'albumEmpty');
   $('viewPosted').hidden=!!state.disconnected;
   $('viewPosted').onclick=()=>{$('panel').close();if($('showMine').getAttribute('aria-pressed')!=='true')$('showMine').click()};
   $('goShoot').onclick=()=>{$('panel').close();$('launch').click()}
 }finally{
    archive.db?.close();checking=false;$('openAlbum').disabled=false
 }
}
