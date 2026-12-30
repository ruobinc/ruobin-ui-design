'use strict';
const $=id=>document.getElementById(id);
const app=$('app'), modal=$('prompt'), motion=matchMedia('(prefers-reduced-motion: reduce)');
const key='taste.motion.v1', names=['A','B'], contexts=['単発','連続'], answers=['A','B','両方好き','両方苦手','差を感じない','場面による','今は決めない'];
let db={draft:null,history:[]}, page='home', activePress, readFailed=false;
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && Array.isArray(saved.history)) db=saved;
}catch{readFailed=true;}
function save(){
  try{
    if(readFailed && localStorage.getItem(key))throw Error('unreadable');
    localStorage.setItem(key,JSON.stringify(db));$('warning').hidden=true;
  }catch{$('warning').hidden=false;}
}
$('retry').onclick=save;
function esc(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');}
function button(id,txt,cls='primary'){return '<button class="'+cls+'" id="'+id+'">'+txt+'</button>';}
function ask(title,description,options){
  $('question').textContent=title;$('explain').textContent=description;$('actions').replaceChildren();
  for(const [title,cb,cls] of options){
    const b=document.createElement('button');b.className=cls||'primary';b.textContent=title;
    b.onclick=()=>{modal.close();cb();};$('actions').append(b);
  }
  const cancel=document.createElement('button');cancel.className='link';cancel.textContent='キャンセル';cancel.onclick=()=>modal.close();$('actions').append(cancel);
  modal.showModal();
}
function mount(view,html){
  cancelPress();
  page=view;app.className=view==='test'?'wide':'';
  app.innerHTML=html;
  $('history').hidden=view==='history';
  $('history').style.display=view==='history'?'none':'flex';
  const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0);
}
function fresh(previous){
  let durations=previous?[...previous.durations].reverse():(Math.random()<.5?[120,220]:[220,120]);
  return {version:'press-01.v1',created:Date.now(),durations,round:0,index:0,mode:'test',
    trials:[[],[]],counts:[[0,0],[0,0]],responses:[{},{}]};
}
function draft(){return db.draft;}
function start(previous){
  db.draft=fresh(previous);save();test();
}
function resume(){
  if(!draft())return start();
  if(draft().mode==='paused')draft().mode=draft().beforePause||'test';
  if(draft().mode==='answer')answer();else test();
}
function intro(title,desc){
  const r=draft().round;
  return '<div class="intro"><div class="tagline"><span>'+(r+1)+' / 2　'+contexts[r]+'</span><div class="steps" aria-hidden="true"><i class="on"></i><i class="'+(r?'on':'')+'"></i></div></div><h1>'+title+'</h1><p class="desc">'+desc+'</p></div>';
}
function test(){
  const d=draft(),r=d.round;
  d.mode='test';
  if(motion.matches)return reduced();
  const title=r?'5回ずつ続けて押そう':'1回ずつ押してみよう';
  const text=r?'AとBを切り替え、自分のペースで連続タップします。':'AとBを切り替え、押し心地を比べます。';
  mount('test',intro(title,text)+
    '<div class="stage"><span id="which" class="badge"></span><button id="sample" type="button" aria-label="保存する、比較用のボタン"><span id="face">保存する</span></button><p class="small">実際の保存は行いません</p></div>'+
    '<div class="controls"><div class="switch" role="group" aria-label="試す案"><button id="s0"></button><button id="s1"></button></div>'+
    '<p class="note" id="status" role="status"></p>'+button('next','回答へ')+
    '<div class="foot"><button id="reset">最初から</button><button id="pause">中断</button></div></div>');
  for(let i=0;i<2;i++)$('s'+i).onclick=()=>{
    if(i===d.index)return;
    cancelPress();resetFace();
    const c=d.counts[r];
    if(c[d.index]<(r?5:1))c[d.index]=0;
    d.index=i;refresh();save();
  };
  const b=$('sample');
  b.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||activePress)return;
    b.setPointerCapture(e.pointerId);press(e.pointerId);
  };
  b.onpointerup=e=>{if(activePress?.id===e.pointerId)release(false);};
  b.onpointercancel=b.onlostpointercapture=e=>{if(activePress?.id===e.pointerId)cancelPress();};
  b.oncontextmenu=e=>e.preventDefault();
  b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)press(e.key);}};
  b.onkeyup=e=>{if(activePress?.id===e.key){e.preventDefault();release(false);}};
  b.onclick=e=>{if(e.detail===0&&!e.pointerType&&!activePress){press('assist');setTimeout(()=>{if(activePress?.id==='assist')release(false);},250);}};
  b.onblur=cancelPress;
  $('next').onclick=answer;$('reset').onclick=reset;$('pause').onclick=pause;
  refresh();save();
}
function resetFace(){
  const face=$('face');if(!face)return;
  face.getAnimations().forEach(a=>a.cancel());face.style.transform='scale(1)';$('sample').classList.remove('down');
}
function move(scale,ms){
  const f=$('face'),from=getComputedStyle(f).transform;
  f.getAnimations().forEach(a=>a.cancel());
  f.style.transform='scale('+scale+')';
  if(!motion.matches)f.animate([{transform:from},{transform:f.style.transform}],{duration:ms,easing:'ease-out'});
}
function press(id){
  if(activePress||page!=='test'||motion.matches)return;
  const d=draft();
  activePress={id,t:performance.now(),reversed:$('face').getAnimations().length>0};
  $('sample').classList.add('down');move(.97,d.durations[d.index]);
}
function release(cancelled){
  const a=activePress;if(!a)return;activePress=null;
  const duration=Math.round(performance.now()-a.t);
  const d=draft(),i=d.index,r=d.round,goal=r?5:1;
  $('sample').classList.remove('down');
  if(cancelled)resetFace();else move(1,100);
  d.trials[r].push({variant:i,ms:duration,interrupted:duration<d.durations[i],duringReturn:a.reversed,cancelled});
  if(!cancelled)d.counts[r][i]=Math.min(goal,d.counts[r][i]+1);
  refresh();save();
}
function cancelPress(){if(activePress)release(true);}
window.addEventListener('blur',cancelPress);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelPress();save();}});
function refresh(){
  const d=draft(),i=d.index,r=d.round,goal=r?5:1,c=d.counts[r];
  $('which').textContent=names[i]+' を表示中';
  for(const j of [0,1]){
    const el=$('s'+j),done=c[j]>=goal;
    el.setAttribute('aria-pressed',String(j===i));
    el.innerHTML='<span>'+names[j]+'</span>'+(r?'<span class="tracking" aria-hidden="true">'+Array.from({length:5},(_,k)=>'<b class="'+(k<c[j]?'hit':'')+'"></b>').join('')+'</span>':'')+'<span class="status '+(done?'checked':'')+'">'+(done?'✓ 済':r?c[j]+' / 5':'未試行')+'</span>';
  }
  const both=c.every(v=>v>=goal);$('next').disabled=!both;
  $('status').textContent=both?'両方試せました。何度でも試し直せます。':c[i]>=goal?'次は「'+names[1-i]+'」に切り替えてください。':'「保存する」を'+(c[i]?'あと':'')+(goal-c[i])+'回押してください。';
}
function reduced(){
  mount('reduced','<h1>動きを減らす設定が有効です</h1><p>縮小を止めています。下のボタンで、色だけが変わる反応を試せます。時間の比較や評価には含めません。</p><div class="stage"><span class="badge">静的な反応</span><button id="sample"><span id="face">保存する</span></button><div id="count" role="status">0 回</div></div>'+button('exit','履歴を開く'));
  let n=0;
  $('sample').onpointerdown=()=>$('sample').classList.add('down');
  $('sample').onpointerup=$('sample').onpointerleave=$('sample').onpointercancel=()=>$('sample').classList.remove('down');
  $('sample').onclick=()=>$('count').textContent=(++n)+' 回';$('exit').onclick=historyList;
}
motion.addEventListener('change',()=>{if(page==='test'||page==='reduced')test();});
function pause(){
  draft().beforePause=draft().mode;draft().mode='paused';
  save();mount('paused','<h1>比較を中断しました</h1><p>続きから再開できます。回答前の記録は結果に含めません。</p><div class="block">'+button('continue','続きから試す')+button('discard','下書きを削除','link danger')+'</div>');
  $('continue').onclick=resume;$('discard').onclick=reset;
}
function reset(){
  ask('最初から試しますか？','今回の下書きを削除します。完了した履歴は残ります。',[['削除してやり直す',()=>start(),'outline danger']]);
}
function answer(){
  const d=draft(),r=d.round,a=d.responses[r];d.mode='answer';save();
  mount('answer',intro('また使いたいのは？',r?'5回続けて押したときの印象を選んでください。':'1回押したときの印象を選んでください。')+
    '<div class="choices" id="like" role="group" aria-label="また使いたい案"></div><h2 id="difficulty">操作しづらい点はありましたか？</h2><div class="choices three" id="problem" role="group" aria-labelledby="difficulty"></div>'+
    '<textarea id="memo" maxlength="600" rows="2" aria-label="任意のメモ" placeholder="気づいたことをメモ（任意）"></textarea>'+
    button('finish',r?'結果を見る':'連続で試す')+'<div class="foot"><button id="again">もう一度試す</button><button id="pause">中断</button></div>');
  const sync=()=>{$('finish').disabled=!a.like||!a.problem;};
  for(const [field,list] of [['like',answers],['problem',['あった','なかった','不明']]]){
    const group=$(field);
    for(const label of list){
      const el=document.createElement('button');el.textContent=label;
      el.setAttribute('aria-pressed',String(a[field]===label));
      el.onclick=()=>{a[field]=label;for(const b of group.children)b.setAttribute('aria-pressed',String(b===el));sync();save();};
      group.append(el);
    }
  }
  $('memo').value=a.memo||'';$('memo').oninput=e=>{a.memo=e.target.value;save();};
  $('again').onclick=test;$('pause').onclick=pause;
  $('finish').onclick=()=>{
    if(!r){d.round=1;d.index=1;test();return;}
    d.completed=Date.now();d.mode='done';db.history.unshift(d);db.draft=null;save();review(d);
  };sync();
}
function date(d){return new Date(d.completed).toLocaleString('ja-JP',{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});}
function condition(d,a){let i=names.indexOf(a.like);return i<0?a.like:a.like+'（'+d.durations[i]+' ms）';}
function review(d){

  const [a,b]=d.responses;
  const selected=d.responses.every(x=>names.includes(x.like));
  const msg=!selected?'場面ごとに、選んだ回答を記録しました。':a.like===b.like?'単発と連続で同じ案を選びました。':'単発と連続で選んだ案が変わりました。';
  const history=d.responses.map((x,i)=>{
    const ms=d.durations[names.indexOf(x.like)];
    const ts=d.trials[i].filter(t=>!t.cancelled);
    const order=ts.map(t=>names[t.variant]).filter((v,j,l)=>v!==l[j-1]).join('、');
    return '<section class="card"><div class="row"><h2>'+(i?'5回続けたとき':'1回押したとき')+'</h2><span class="badge">'+esc(x.like)+'</span></div>'+
    (ms?'<div class="metric">'+ms+' ms</div><div class="bar"><b style="width:'+ms/220*100+'%"></b></div>':'<p class="block">時間の優劣はつけていません。</p>')+
    '<p class="sub">操作しづらい点　'+esc(x.problem)+'</p>'+(x.memo?'<p class="memo">'+esc(x.memo)+'</p>':'')+
    '<details><summary>操作の記録</summary><p>試した順番　'+order+'<br>縮みきる前に指を離した回数　'+ts.filter(t=>t.interrupted).length+' / '+ts.length+'<br>戻る途中で次を押した回数　'+ts.filter(t=>t.duringReturn).length+'</p><p class="memo">押していた時間（ミリ秒）<br>'+ts.map(t=>names[t.variant]+' '+t.ms).join('、')+'</p></details></section>';
  }).join('');
  mount('result','<div class="tagline">'+date(d)+'</div><h1>場面ごとの選択</h1><p>'+msg+'</p><div class="block"><h2>縮小にかかる時間</h2><p>A は '+d.durations[0]+' ms、B は '+d.durations[1]+' ms。どちらもすぐに反応し、元の97%まで縮みます。</p></div>'+
  history+'<div class="block"><h2>順番を変えてみる</h2><p>次はAとBの中身を入れ替えます。'+(d.responses.some(x=>x.like==='差を感じない')?'少し長く押すと違いが見えやすくなります。':'別の日にも同じ選択になるか試せます。')+'</p></div>'+
  button('swap','順番を入れ替えて試す')+button('past','履歴を見る','link')+
  '<div class="foot"><small>'+esc(d.version)+'</small><button class="danger" id="remove">この記録を削除</button></div>');
  $('swap').onclick=()=>restart(d);$('past').onclick=historyList;
  $('remove').onclick=()=>ask('この記録を削除しますか？','回答、メモ、操作の記録を削除します。',[['削除する',()=>{db.history=db.history.filter(x=>x!==d);save();historyList();},'outline danger']]);
}
function hasProgress(){return draft()&&draft().trials.some(t=>t.length);}
function restart(prev){
  if(hasProgress())ask('下書きを置き換えますか？','進行中の比較を破棄して、新しい比較を始めます。',[['置き換える',()=>start(prev)]]);
  else start(prev);
}
function historyList(){
  mount('history','<h1>比較の履歴</h1><p>回答とメモはこのブラウザ内だけに保存します。サイトデータを消すと履歴も消えます。</p>'+
  '<div class="block">'+button('back',hasProgress()?'続きから試す':'比較に戻る')+(hasProgress()?button('drop','下書きを削除','link danger'):'')+'</div>'+
  (db.history.length?'<h2>完了した比較　'+db.history.length+'件</h2><div id="list"></div>'+button('clear','完了した履歴をすべて削除','link danger'):'<p class="card">完了した比較はまだありません。</p>'));
  $('back').onclick=resume;
  if($('drop'))$('drop').onclick=()=>ask('下書きを削除しますか？','途中の回答と操作の記録を削除します。',[['削除する',()=>{db.draft=null;save();historyList();},'outline danger']]);
  for(const d of db.history){
    const b=document.createElement('button');b.className='entry card';
    b.innerHTML=date(d)+'<small>単発　'+esc(condition(d,d.responses[0]))+'<br>連続　'+esc(condition(d,d.responses[1]))+'</small>';
    b.onclick=()=>review(d);$('list').append(b);
  }
  if($('clear'))$('clear').onclick=()=>ask('完了した履歴をすべて削除しますか？','この操作は取り消せません。下書きは残ります。',[['すべて削除',()=>{db.history=[];save();historyList();},'outline danger']]);
}
$('history').onclick=()=>{if(hasProgress()&&db.history.length&&page!=='result')ask('以前の結果を表示しますか？','前回の設定値を確認すると、今回の比較に影響することがあります。',[['履歴を見る',historyList]]);else historyList();};
resume();
