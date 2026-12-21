import {tr,english,printLabel,countLabel,locale} from './strings.js';
import {$,printURL,state,escape as esc,icon,api,segment,refreshMe,syncMe,age,avatar,confirmAction,modal,panelHeader,toast,alertError,closeButton,empty,phases,symbols} from './ui.js';
import {startLeaders,refreshLeaders} from './leaders.js';
export {refreshLeaders};
let authorName='',mode='recommend',lastMode='recommend',stamp=0,offset=0,boardToken=0,reading=0,opened=null,mark=null;
const posts=new Map(),inFlight=new Set();
startLeaders(name=>{
 authorName=name;loadBoard(name===state.me.name?'mine':'author');
 const board=$('ranking');
 if(board.getBoundingClientRect().top<80||board.getBoundingClientRect().top>innerHeight*.46)
    board.scrollIntoView({block:'start',behavior:'smooth'})
});
const tabs=segment($('filterTabs'),value=>loadBoard(value));
const ellipsis=txt=>'<div class="loading"><span class="spin"></span>'+esc(txt)+'</div>';
const lens=p=>p.lens==='thermal'?tr('热成像仪'):p.lens==='drone'?tr('穿越机'):`${tr('相机 ·')} `+p.mm+' mm';
function author(p){
 return p.official?`<span class="avatar official"><img src="/static/mark.svg" alt=""></span><span>${tr('官方精选')}</span>`:
    avatar(p.author)+'<span>'+esc(p.author)+'</span>';
}
function details(p){
 return '<span>'+icon('lens')+esc(lens(p))+'</span><span>'+icon(symbols[p.sun])+tr(phases[p.sun])+'</span>'
}
function updateCards(p){
 posts.set(p.id,p);
 for(const el of document.querySelectorAll('[data-works="'+p.id+'"]')){
    const vote=el.querySelector('[data-like]'),discuss=el.querySelector('[data-talk]');
    if(vote){
       vote.setAttribute('aria-pressed',String(p.liked));vote.disabled=p.mine;
       vote.setAttribute('aria-label',p.mine?(english()?countLabel(p.likes,'获赞','like'):'获赞 '+p.likes+' 次'):(p.liked?tr('取消点赞'):tr('点赞')));
       vote.title=p.mine?(english()?countLabel(p.likes,'获赞','like'):'获赞 '+p.likes+' 次'):(p.liked?tr('取消点赞'):tr('点赞'));
       vote.innerHTML=icon('heart')+p.likes;
    }
    const views=el.querySelector('[data-views]');
    if(views){views.textContent=p.views.toLocaleString(locale());const label=views.parentNode.querySelector('[data-view-label]');if(label)label.textContent=viewLabel(p.views)}
    if(discuss){discuss.innerHTML=icon('comment')+p.comments;discuss.setAttribute('aria-label',(english()?countLabel(p.comments,'条','comment'):'评论 '+p.comments+' 条'))}
 }
}
async function voteFor(id){
 const p=posts.get(id);
 if(!p||p.mine||inFlight.has(id))return;
 inFlight.add(id);updateCards({...p,liked:!p.liked,likes:p.likes+(p.liked?-1:1)});
 try{const fresh=await api('/photos/'+id+'/like','PUT',{liked:!p.liked});updateCards(fresh);if(!fresh.official)refreshLeaders()}
 catch(error){updateCards(p);alertError(error)}
 finally{inFlight.delete(id)}
}
function actions(){
 return '<button class="actionButton" data-like></button><button class="actionButton" data-talk></button>'
}
function bindActions(el,p,openComments){
 el.querySelector('[data-like]').onclick=()=>voteFor(p.id);
 el.querySelector('[data-talk]').onclick=openComments;
 updateCards(p)
}
function addCard(post,rank){
 const p=printLabel(post);
 if(p.official){
    p.tile=printURL(p.tile);p.full=printURL(p.full)
 }
 const card=document.createElement('article');
 card.className='photoCard lg-surface';card.dataset.works=p.id;
 const alt=esc(p.title===p.subject?p.title:p.title+' · '+p.subject);
 const number=mode==='hot'?'<span class="badge rank'+Math.min(4,rank)+'">'+String(rank).padStart(2,'0')+'</span>':'';
 const img='<img src="'+esc(p.tile)+'" alt="'+alt+'" decoding="async" loading="'+(rank<=6?'eager':'lazy')+'">';
 card.innerHTML=`<button class="openCard" aria-label="${tr('查看作品')} `+alt+'"><span class="shot'+(p.portrait?' vertical':'')+'">'+(p.portrait?img:'')+img+number+
   '<span class="shotMeta">'+details(p)+viewCount(p)+'</span></span><span class="cardTitle"><strong translate="no" dir="auto">'+esc(p.title)+'</strong><span>'+esc(p.title===p.subject?'':p.subject)+'</span></span></button>'+
   '<div class="cardFoot"><span class="signature">'+author(p)+'</span><span class="counts">'+actions()+'</span></div>';
 card.querySelector('.openCard').onclick=()=>showWork(p.id);
 $('photos').append(card);
 bindActions(card,p,()=>showWork(p.id,true))
}
function switchTitle(){
 const mine=mode==='mine',person=mode==='author';
 $('boardTitle').textContent=mine?tr('我的作品'):person?authorName+(english()?'':' ')+tr('的作品'):tr('作品排行榜');
 $('boardTitle').title=$('boardTitle').textContent;
 $('filterTabs').hidden=mine||person;$('method').hidden=mine||person;
 $('backBoard').hidden=!(mine||person);
 $('showMine').setAttribute('aria-pressed',String(mine));
 $('photos').dataset.mode=mode;
 if(!mine&&!person){tabs(mode);lastMode=mode}
}
export async function loadBoard(nextMode,more=false){
 if(!more){
    mode=nextMode||lastMode;
    stamp=0;offset=0;switchTitle();
    $('photos').setAttribute('aria-busy','true');
 }
 const key=++boardToken;
 $('morePhotos').hidden=true;$('boardState').innerHTML=ellipsis(tr('正在打开作品'));
 try{
   const r=await api('/photos?mode='+mode+'&offset='+offset+'&stamp='+stamp+'&size=12'+(mode==='author'?'&author='+encodeURIComponent(authorName):''));
   if(key!==boardToken)return;
   if(!more)$('photos').replaceChildren();
   $('photos').removeAttribute('aria-busy');
   stamp=r.stamp;offset=r.next??(offset+r.items.length);
   const seen=new Set([...$('photos').children].map(el=>Number(el.dataset.works)));
   for(const p of r.items)if(!seen.has(p.id))addCard(p,$('photos').childElementCount+1);
   $('boardState').innerHTML=$('photos').childElementCount?'':empty(tr('还没有发布作品'),tr('进入游戏拍照，按 B 打开相册，选择想分享的作品。'),'lens');
   $('morePhotos').hidden=!r.more;
   syncMe().catch(()=>{})
 }catch(e){
   if(key!==boardToken)return;
   $('photos').removeAttribute('aria-busy');
   $('boardState').innerHTML=empty(tr('没有加载成功'),e.message,'info')+`<button class="lg-button" id="tryBoard">${tr('重新加载')}</button>`;
   $('tryBoard').onclick=()=>loadBoard(mode,more)
 }
}
export const reload=()=>loadBoard(mode);
$('showMine').onclick=()=>{
  loadBoard(mode==='mine'?lastMode:'mine');
  const y=$('ranking').getBoundingClientRect().top;
  if(y<0||y>innerHeight*.4)$('ranking').scrollIntoView({block:'start',behavior:'smooth'})
};
$('backBoard').onclick=()=>loadBoard(lastMode);
$('morePhotos').onclick=()=>loadBoard(mode,true);
$('method').onclick=()=>{
 const note=panelHeader(tr('排名规则'))+
 '<div class="manual"><section><h3>'+icon('sparkle')+`${tr('推荐')}</h3><p>${tr('结合你点赞或评论过的鸟种、作者和拍摄工具，优先展示新作，也会穿插不同作者和主题。刚开始时可以先看官方样片。')}</p></section>`+
 '<section><h3>'+icon('time')+`${tr('最新')}</h3><p>${tr('按首次发布时间排列。个人相册里的照片只有在你确认发布后才会出现在这里。')}</p></section>`+
 '<section><h3>'+icon('hot')+`${tr('最热')}</h3><p>${tr('综合点赞数、参与评论的人数和发布时间。每个人在同一张照片下只计一次参与，作者自己的留言不计入热度。越早的作品，热度随时间逐渐降低。')}</p></section></div>`;
 modal('panel',note,tr('排名规则'),'guidePanel')
};
function statusForFrame(id){
 state.dirty=true;
 if(!mark||!state.frame)return;
 state.frame.contentWindow.postMessage({type:'field:posted',shot:mark.shot,id},location.origin)
}
function focusBack(){
 requestAnimationFrame(()=>{
    if(state.frame&&!document.querySelector('dialog[open]'))state.frame.focus()
 })
}
export async function publish(msg){
 const {account,shot,id,lens:kind,mm,sun}=msg;
 let {jpeg,subject}=msg;
 mark={shot,id:id||null};
 if(id)return showWork(id);
 if(typeof jpeg!=='string'||!jpeg.startsWith('data:image/jpeg;base64,'))throw Error(tr('请等待相册显影后重试。'));
 const body=panelHeader(tr('发布作品'))+
  `<div class="publishGrid"><figure class="proofArea"><img id="proofPhoto" alt="${tr('待发布的照片')}"></figure>`+
  '<form id="publishForm"><div class="exposure">'+details(msg)+'</div>'+
  `<label for="publicationTitle">${tr('作品标题')}<span>${tr('选填')}</span></label><div class="lg-field"><input id="publicationTitle" maxlength="40" autocomplete="off" placeholder="${tr('留空沿用照片名称')}"></div>`+
  `<label for="publicationNote">${tr('拍摄手记')}<span>${tr('选填')}</span></label><div class="lg-field"><textarea id="publicationNote" maxlength="300" rows="3" placeholder="${tr('记录你看到的那一刻…')}"></textarea></div>`+
  `<p class="fine" id="publishStatus">${tr('将以「')}`+esc(state.me.name)+`${tr('」的名义公开这张照片和手记。原图可在本机相册导出。')}</p>`+
  `<div class="buttons"><button type="button" class="lg-button" data-close>${tr('取消')}</button><button id="sendPost" class="lg-button primary">`+icon('send')+`${tr('确认发布')}</button></div></form></div>`;
 const win=modal('compose',body,tr('发布作品'));
 win.onclose=()=>focusBack();
 win.oncancel=e=>{if(win.dataset.busy)e.preventDefault()};
 $('proofPhoto').src=jpeg;
 const title=$('publicationTitle'),note=$('publicationNote');
 const fallback=()=>Array.from(subject||'雨林').slice(0,40).join('');
 title.placeholder=tr('留空使用「')+fallback()+(english()?'”':'」');
 const form=$('publishForm'),send=$('sendPost'),status=$('publishStatus');
 const disclosure=status.textContent;
 const valid=()=>win.open&&form.isConnected&&mark?.shot===shot&&state.me?.id===account;
 let pending=!!msg.pending;
 const prepare=async()=>{
    if(!pending||!valid())return;
    status.textContent=tr('高清素材仍在下载，可以先填写标题和手记。');
    send.disabled=true;send.innerHTML=`<span class="spin"></span>${tr('准备高清照片')}`;
    try{
       const asset=await state.frame.contentWindow.preparePublication(shot,()=>!valid());
       if(!valid())return;
       if(!asset.jpeg.startsWith('data:image/jpeg;base64,'))throw Error();
       jpeg=asset.jpeg;subject=asset.subject;
       $('proofPhoto').src=jpeg;title.placeholder=tr('留空使用「')+fallback()+(english()?'”':'」');
       status.textContent=disclosure;send.innerHTML=icon('send')+tr('确认发布');pending=false
    }catch{
       status.textContent=tr('高清照片暂未就绪。快门记录已保留，可联网重试。');
       send.textContent=tr('重试高清')
    }finally{send.disabled=false}
 };
 if(pending)prepare();
 $('publishForm').onsubmit=async event=>{
    event.preventDefault();
    if(win.dataset.busy)return;
    if(pending){await prepare();return}
    const payload={account,shot,jpeg,subject,lens:kind,mm,sun,title:title.value.trim()||fallback(),note:note.value.trim()};
    const buttons=win.querySelectorAll('button');
    win.dataset.busy='1';buttons.forEach(b=>b.disabled=true);$('sendPost').innerHTML=`<span class="spin"></span>${tr('发布中')}`;
    try{
       const r=await api('/photos','POST',payload);
       mark.id=r.photo.id;statusForFrame(r.photo.id);posts.set(r.photo.id,r.photo);
       syncMe().catch(()=>{});
       if(!win.open)return;
       modal('compose','<div class="done"><div class="success">'+icon('check')+'</div><h2>'+(r.exists?tr('作品已在排行榜'):tr('作品已发布'))+
           `</h2><p>${tr('可以在「排行榜 · 我的作品」查看照片和收到的评论。')}</p>`+
           `<div class="buttons pair"><button class="lg-button" data-close>${tr('回到相册')}</button><button class="lg-button primary" id="seePost">${tr('查看作品')}`+icon('right')+'</button></div></div>',tr('作品已发布'),'published');
       $('seePost').onclick=()=>{win.close();showWork(r.photo.id)}
    }catch(e){
       if($('publishStatus')){$('publishStatus').textContent=e.message;$('publishStatus').classList.add('danger')}
    }finally{
       delete win.dataset.busy;buttons.forEach(b=>b.disabled=false);
       if($('sendPost'))$('sendPost').innerHTML=icon('send')+tr('确认发布')
    }
 }
}
function addComment(c,post){
 const row=document.createElement('article');
 row.className='reply';row.id='comment-'+c.id;
 const heading='<div class="commentBy"><b>'+esc(c.name)+'</b>'+(c.owner?`<span class="byAuthor">${tr('作者')}</span>`:'')+'<time>'+age(c.created)+'</time></div>';
 const quote=c.replyTo?'<blockquote>'+esc(c.replyTo)+'　'+esc(c.quote)+'</blockquote>':'';
 row.innerHTML=avatar(c.name)+'<div>'+heading+quote+'<p>'+esc(c.body)+`</p><div class="rowActions"><button class="textButton" data-reply>${tr('回复')}</button>`+
    (c.removable?`<button class="textButton" data-clear>${tr('删除')}</button>`:'')+'</div></div>';
 row.querySelector('[data-reply]').onclick=()=>{
   $('commentBody').dataset.reply=c.id;$('replyName').textContent=`${tr('回复')} `+c.name;
   $('replyLine').hidden=false;$('commentBody').focus()
 };
 const trash=row.querySelector('[data-clear]');
 if(trash)trash.onclick=async()=>{
   if(!await confirmAction(tr('删除这条评论？'),tr('这条消息也会从关联的评论通知中移除。'),tr('删除'),true))return;
   try{await api('/comments/'+c.id,'DELETE');await showWork(post.id)}catch(e){alertError(e)}
 };
 $('thread').append(row)
}
async function followDiscussion(p,data,focus=null){
 if(!opened||opened.id!==p.id||!$('thread'))return;
 if(!data.items.length&&!$('thread').childElementCount)$('thread').innerHTML=empty(tr('还没有评论'),tr('来聊聊画面里的发现。'),'comment');
 for(const c of data.items)if(!$('comment-'+c.id))addComment(c,p);
 const more=$('moreComments');more.hidden=!data.more;
 const last=data.items.at(-1)?.id;
 more.onclick=async()=>{
   more.disabled=true;
   try{await followDiscussion(p,await api('/photos/'+p.id+'/comments?before='+last))}
   catch(e){alertError(e)}finally{more.disabled=false}
 };
 if(focus){
    if(!$('comment-'+focus)&&last&&focus<last){
       const part=await api('/photos/'+p.id+'/comments?before='+(focus+1));
       if(!opened||opened.id!==p.id||!$('thread'))return;
       const older=part.items.find(c=>c.id===focus);
       if(older&&!$('comment-'+focus)){addComment(older,p);$('thread').prepend($('comment-'+focus))}
    }
    const el=$('comment-'+focus);
    if(el){el.classList.add('highlighted');el.scrollIntoView({block:'nearest'})}
 }
}
async function refreshDiscussion(pid,focus=null){
 const result=await api('/photos/'+pid);
 if(!opened||opened.id!==pid||!$('thread'))return;
 const {photo:p,comments}=result;
 opened=p;updateCards(p);$('thread').replaceChildren();
 await followDiscussion(p,comments,focus)
}
function zoomWork(p){
 const d=modal('magnified','<img alt="'+esc(p.title)+'" src="'+esc(p.full)+'">'+closeButton(tr('关闭大图')),tr('查看大图'));
 d.querySelector('img').onclick=()=>d.close()
}
const viewLabel=n=>english()&&n===1?'view':tr('浏览');
function viewCount(p){
  return p.official?'':`<span title="${tr('每位观众对单件作品只计一次')}">`+icon('eye')+'<span data-views>'+p.views.toLocaleString(locale())+'</span> <span data-view-label>'+viewLabel(p.views)+'</span></span>'
}
async function countView(p,img,key){
  if(p.official||p.mine)return;
  try{
    await img.decode();
    if(!img.isConnected||key!==reading||!img.naturalWidth||document.hidden)return;
    const info=await api('/photos/'+p.id+'/view','PUT');
    const latest=posts.get(p.id);
    if(latest)updateCards({...latest,views:info.views});
    if(info.added)refreshLeaders()
  }catch{}
}
export async function showWork(pid,focusInput=false,focusComment=null){
 const key=++reading;
 let win=modal('lightbox','<div class="coverLoading">'+ellipsis(tr('打开作品'))+closeButton()+'</div>',tr('查看作品'));
 win.onclose=()=>{
    if(win.open)return;
    opened=null;reading++;focusBack();
 };
 try{
   const {photo,comments}=await api('/photos/'+pid);
   const p=printLabel(photo);
   if(p.official)p.full=printURL(p.full);
   if(key!==reading||!win.open)return;
   opened=p;
   const head='<div class="byline"><span class="signature">'+author(p)+'</span><small>'+esc(p.official?tr('游戏实景'):age(p.created))+'</small>'+
      (p.mine?`<button class="textButton trash" id="withdraw" aria-label="${tr('撤下作品')}" title="${tr('撤下作品')}">`+icon('trash')+'</button>':'')+closeButton()+'</div>';
   const intro='<div class="workIntro"><h2 translate="no" dir="auto">'+esc(p.title)+'</h2>'+(p.note?'<p>'+esc(p.note)+'</p>':'')+
      '<div class="exposure"><span>'+icon('feather')+esc(p.subject)+'</span>'+details(p)+viewCount(p)+'</div>'+
      `<div class="commentsHead"><h3 id="commentTitle">${tr('作品讨论')}</h3><span class="counts">`+actions()+'</span></div></div>';
   const side='<section class="conversation" data-works="'+p.id+'">'+head+
      '<div class="discussion">'+intro+`<div id="thread"></div><button class="textButton" id="moreComments" hidden>${tr('查看更多评论')}</button></div>`+
      `<form id="writeComment"><div id="replyLine" hidden><span id="replyName"></span><button id="noReply" type="button" class="textButton" aria-label="${tr('取消回复')}">`+icon('close')+'</button></div>'+
      `<div class="lg-field"><textarea id="commentBody" rows="2" maxlength="360" placeholder="${tr('写下评论…')}" aria-label="${tr('评论内容')}" required></textarea>`+
      `<button id="submitComment" type="submit" aria-label="${tr('发送评论')}" class="lg-button primary" disabled>`+icon('send')+'</button></div></form></section>';
   win=modal('lightbox',`<div class="workView"><button class="workImage" id="zoomWork" aria-label="${tr('查看大图')}"><img alt="`+esc(p.title)+'" src="'+esc(p.full)+'"><span>'+icon('expand')+'</span></button>'+side+'</div>',p.title);
   $('zoomWork').onclick=()=>zoomWork(p);
   countView(p,$('zoomWork').querySelector('img'),key);
   if(p.mine)$('withdraw').onclick=async()=>{
      if(!await confirmAction(tr('从排行榜撤下作品？'),tr('点赞和评论会一并删除。本机相册里的原始拍摄记录会保留。'),tr('撤下作品'),true))return;
      try{
         await api('/photos/'+pid,'DELETE');
         if(state.frame&&mark?.id===pid){statusForFrame(null);mark.id=null}
         win.close();posts.delete(pid);
         if(!state.frame)loadBoard(mode);else state.dirty=true;
         syncMe().catch(()=>{});refreshLeaders();toast(tr('作品已撤下'))
      }catch(e){alertError(e)}
   };
   const input=$('commentBody'),submit=$('submitComment');
   bindActions(win.querySelector('.conversation'),p,()=>input.focus());
   $('noReply').onclick=()=>{delete input.dataset.reply;$('replyLine').hidden=true;input.focus()};
   input.oninput=()=>submit.disabled=!input.value.trim();
   input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&!e.isComposing&&e.key==='Enter'){e.preventDefault();if(!submit.disabled)$('writeComment').requestSubmit()}};
   $('writeComment').onsubmit=async ev=>{
      ev.preventDefault();
      if(submit.disabled||!input.value.trim())return;
      input.disabled=submit.disabled=true;
      try{
         const r=await api('/photos/'+pid+'/comments','POST',{body:input.value.trim(),reply:Number(input.dataset.reply)||null});
         if(opened?.id!==pid)return;
         input.value='';delete input.dataset.reply;$('replyLine').hidden=true;
         await refreshDiscussion(pid,r.id)
      }catch(e){alertError(e)}
      finally{input.disabled=false;submit.disabled=!input.value.trim()}
   };
   await followDiscussion(p,comments,focusComment);
   if(focusInput)input.focus();
   if((state.me.unread||p.mine||focusComment)&&comments.items.length){
      refreshMe(await api('/inbox/read','POST',{photo:pid,through:comments.items[0].id}))
   }
 }catch(e){
    if(key!==reading||!win.open)return;
    if(e.status===404&&state.frame&&mark?.id===pid){statusForFrame(null);mark.id=null}
    modal('lightbox','<div class="coverLoading">'+closeButton()+empty(tr('无法打开作品'),e.message,'info')+'</div>',tr('无法打开作品'))
 }
}
export async function inbox(){
 const win=modal('panel',panelHeader(tr('收到的评论'),`<button id="markRead" class="textButton" disabled>${tr('全部已读')}</button>`)+
   `<div id="activityList"></div><div class="moreLine"><button id="moreNotices" class="textButton" hidden>${tr('加载更多')}</button></div>`,tr('收到的评论'),'notifications');
 const list=$('activityList'),next=$('moreNotices'),markAll=$('markRead');
 let latest=0;
 async function load(before=0){
    next.hidden=true;
    if(!before)list.innerHTML=ellipsis(tr('读取消息'));
    try{
       const r=await api('/inbox'+(before?'?before='+before:''));
       if(!list.isConnected)return;
       if(!before){list.replaceChildren();latest=r.items[0]?.id||0}
       for(const n of r.items){
          const el=document.createElement('button');el.className='notice'+(n.seen?'':' new');
          el.innerHTML=avatar(n.name)+'<span class="messageText"><span><b>'+esc(n.name)+'</b> '+(n.mine?tr('评论了你的作品'):tr('回复了你的评论'))+'</span><strong>'+esc(n.body)+'</strong>'+
             '<small><bdi translate="no">'+esc(n.title)+'</bdi>'+'　·　'+age(n.created)+'</small></span><img alt="" src="'+esc(n.tile)+'">';
          el.onclick=()=>{win.close();showWork(n.photo,false,n.comment)};
          list.append(el)
       }
       if(!list.childElementCount)list.innerHTML=empty(tr('暂时没有新消息'),tr('作品收到评论或有人回复你时，会出现在这里。'),'bell');
       markAll.disabled=!list.querySelector('.new')&&!state.me.unread;
       next.hidden=!r.more;next.onclick=()=>load(r.items.at(-1).id)
    }catch(e){if(!before)list.innerHTML=empty(tr('未能加载评论'),e.message,'info');else alertError(e)}
 }
 markAll.onclick=async()=>{
    try{
      const r=await api('/inbox/read','POST',{through:latest});
      refreshMe(r);for(const el of list.querySelectorAll('.new'))el.classList.remove('new');markAll.disabled=true
    }catch(e){alertError(e)}
 };
 await load()
}
