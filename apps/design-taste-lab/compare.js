'use strict';
const $=id=>document.getElementById(id), app=$('app'), key='taste.screens.v1';
const names=['A','B','C'], looks=['clean','noir','press'];
const styles=['白地と青、丸みのある構成','暗い背景と明るいアクセント','紙色と明朝体、罫線のある構成'];
const other=['差を感じない','どれも好き','どれも苦手','今は保留'];
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const row=(l,r,c='')=>'<div class="row '+c+'">'+l+r+'</div>';
const brand=(l,r)=>row('<span>'+l+'</span>','<span>'+r+'</span>','brand');
const button=(id,label,cls='primary')=>'<button id="'+id+'" class="'+cls+'">'+label+'</button>';
const tabs=(labels,sel)=>'<div class="tabs">'+labels.map((v,i)=>'<button data-set="'+i+'" aria-pressed="'+(sel===i)+'">'+v+'</button>').join('')+'</div>';
function sales(n,style){
  const data=[[32,44,36,52,57,50,66],[50,45,40,46,36,48,42]][n];
  const points=data.map((p,i)=>(i*50)+','+(80-p)).join(' ');
  const paths=style===1?data.map((v,i)=>'<rect x="'+(i*44+2)+'" y="'+(80-v)+'" width="31" height="'+v+'" rx="3" opacity="'+(i===6?1:.6)+'"/>').join(''):
  '<polygon points="0,80 '+points+' 300,80" opacity="'+(style===0?.11:0)+'"/><polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="'+(style===0?3:2)+'"/>'+data.map((p,i)=>'<circle cx="'+(i*50)+'" cy="'+(80-p)+'" r="'+(style===0&&i!==6?0:3.8)+'"/>').join('');
  return brand('売上レポート','STORE 01')+row('<div><small>週間売上</small><div class="num">¥'+(n?'307,000':'337,000')+'</div></div>','<span class="hint">'+(n?'前週比 −3.2%':'前週比 +9.8%')+'</span>')+
  '<svg class="graph" viewBox="-6 0 312 84" preserveAspectRatio="none" role="img" aria-label="月曜から日曜の売上、千円単位 '+data.join('、')+'" fill="currentColor"><path d="M0 80H300 M0 47H300 M0 14H300" stroke="currentColor" opacity=".16" stroke-dasharray="3 3"/>'+paths+'</svg>'+
  row('<small>月</small>','<small>日</small>')+tabs(['今週','先週'],n);
}
function tasks(n){
  return brand('今日の予定','MON 08')+row('<h2 class="title">やること</h2>','<span class="hint">'+[1,2,4].filter(v=>n&v).length+' / 3 完了</span>')+
  ['週次レポートを確認','デモの準備','チームに共有'].map((label,i)=>'<button data-set="'+(n^(1<<i))+'" class="task" aria-pressed="'+!!(n&(1<<i))+'"><i>'+(n&(1<<i)?'✓':'')+'</i><b>'+label+'</b><small>'+['09:30','11:00','14:30'][i]+'</small></button>').join('');
}
function chat(n){
  return brand('分析アシスタント','AI')+'<p class="message">今週の売上はどうだった？</p><div><h2 class="title">'+['前週より9.8%増えました','日曜日が売上のピークです','週末の在庫に注目です'][n]+'</h2><p>'+['今週の売上は33.7万円。先週より3万円増えています。','日曜日は6.6万円。週全体の約20%を占めました。','週末によく売れた商品の在庫を、金曜日に確認しましょう。'][n]+'</p></div>'+tabs(['要約','曜日別','次の一手'],n);
}
function reading(n){
  return brand('街のノート','VOL. 08')+'<h2 class="title">朝の東京、川沿いの散歩</h2><p class="article">'+(n?'橋を渡ると、向こう岸からパンの焼ける香りが届いた。小さな店の前に自転車が二台。今日はここで朝食をとることにした。':'まだ人の少ない隅田川のほとり。朝日が水面に映るたび、橋の下のコンクリートに細い光が揺れる。')+'</p>'+row('<small>'+(n+1)+' / 2 ページ</small>','<button class="solid" data-set="'+(1-n)+'">'+(n?'前のページ':'続きを読む')+'</button>','bottom');
}
function settings(n){
  return brand('環境設定','通知')+'<h2 class="title">お知らせを受け取る</h2><div>'+['朝のサマリー','売上の変化','週次レポート'].map((v,i)=>'<button class="row toggle" role="switch" aria-checked="'+!!(n&(1<<i))+'" data-set="'+(n^(1<<i))+'">'+v+'<span>'+(n&(1<<i)?'オン':'オフ')+'<i></i></span></button>').join('')+'</div>';
}
const tests=[
 ['売上ダッシュボード','今週と先週を切り替えてみましょう。',sales,0],
 ['タスク一覧','予定をタップして完了にしてみましょう。',tasks,0],
 ['AIチャット','「曜日別」や「次の一手」を開いてみましょう。',chat,0],
 ['記事の読みやすさ','次のページまで読んでみましょう。',reading,0],
 ['通知の設定','通知をオン・オフしてみましょう。',settings,5]
];
let db={run:null,history:[]};
try{db=JSON.parse(localStorage.getItem(key))||db;}catch{$('warning').hidden=false;}
function save(){try{localStorage.setItem(key,JSON.stringify(db));$('warning').hidden=true;}catch{$('warning').hidden=false;}}
$('retry').onclick=save;
function shuffle(){
 const a=[0,1,2];
 for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function start(){
 db.run={id:Date.now(),version:'screens-01',round:0,items:tests.map(([title])=>({title,order:shuffle(),seen:[true,false,false],index:0,choice:'',memo:''}))};
 save();show();
}
function mount(html,two=false){
 app.className=two?'two':'';
 app.innerHTML=html;
 const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0);
}
function show(){
 if(!db.run)return start();
 const run=db.run,i=run.round,x=run.items[i],test=tests[i];
 mount('<div><div class="tagline">画面比較　'+(i+1)+' / '+tests.length+'<span class="progress">'+tests.map((_,j)=>'<i class="'+(j<=i?'filled':'')+'"></i>').join('')+'</span></div><h1>'+x.title+'</h1><p>'+test[1]+'</p><div class="variants" role="group" aria-label="画面を切り替える">'+names.map((name,j)=>button('v'+j,name,'')).join('')+'</div></div><section id="demo" aria-label="操作サンプル"></section><div id="choose"><p id="guide" role="status"></p><section id="vote" hidden><h2>毎日使うならどの画面？</h2><div class="chosen" id="mainVote"></div><div class="chosen misc" id="altVote"></div><details id="notes"><summary>理由をメモ（任意）</summary><textarea id="note" maxlength="400" aria-label="理由をメモ"></textarea></details>'+button('next',i===tests.length-1?'結果を見る':'次の比較へ')+'</section><div class="foot">'+(i?button('prev','前の比較','link'):'<small>サンプルデータ</small>')+button('pause','中断','link')+'</div></div>',true);
 const list=[...names,...other];
 list.forEach((label,j)=>{
   const b=document.createElement('button');b.textContent=label;
   b.onclick=()=>{x.choice=label;mark();save();};
   $(j<3?'mainVote':'altVote').append(b);
 });
 function mark(){
   document.querySelectorAll('.chosen button').forEach(el=>el.setAttribute('aria-pressed',String(x.choice===el.textContent)));
   $('next').disabled=!x.choice;
 }
 mark();$('note').value=x.memo;$('note').oninput=e=>{x.memo=e.target.value;save();};
 function change(j){
   x.index=j;x.seen[j]=true;
   const style=x.order[j];
   names.forEach((name,k)=>{
     const el=$('v'+k);el.setAttribute('aria-pressed',String(k===j));
     el.innerHTML=name+' <small>'+(j===k?'表示中':x.seen[k]?'確認済':'未表示')+'</small>';
   });
   function draw(state){
     $('demo').innerHTML='<div class="sample '+looks[style]+'">'+test[2](state,style)+'</div>';
     $('demo').querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{draw(Number(b.dataset.set));$('demo').querySelectorAll('button')[k].focus({preventScroll:true});});
   }
   draw(test[3]);
   const left=names.filter((_,k)=>!x.seen[k]);
   $('guide').textContent=left.length?'上の '+left.join('・')+' に切り替えて比べてください。':'';
   $('vote').hidden=!!left.length;save();
 }
 names.forEach((_,j)=>$('v'+j).onclick=()=>change(j));change(x.index);
 $('pause').onclick=()=>{save();mount('<h1>比較を中断しました</h1><p>回答はこのブラウザに残ります。</p><div class="block">'+button('continue','続きから試す')+button('remove','下書きを削除','link danger')+'</div>');$('continue').onclick=show;$('remove').onclick=()=>confirmDelete('下書き',()=>{db.run=null;start();});};
 if(i)$('prev').onclick=()=>{run.round--;show();};
 $('next').onclick=()=>{
   if(!x.choice||!x.seen.every(Boolean))return;
   if(i<tests.length-1){run.round++;show();return;}
   run.completed=Date.now();db.history.unshift(run);db.run=null;save();result(run);
 };
}
function confirmDelete(label,fn){
 const d=$('prompt');$('question').textContent=label+'を削除しますか？';$('explain').textContent='元には戻せません。';
 $('actions').innerHTML=button('cancel','キャンセル')+button('yes','削除する','outline danger');
 $('cancel').onclick=()=>d.close();$('yes').onclick=()=>{d.close();fn();};d.showModal();
}
function date(r){return new Date(r.completed).toLocaleString('ja-JP',{dateStyle:'short',timeStyle:'short'});}
function result(r){
 const picked=x=>x.order[names.indexOf(x.choice)];
 const counts=styles.map((_,k)=>r.items.filter(x=>picked(x)===k).length);
 mount('<div class="tagline">'+date(r)+'</div><h1>今回の選択</h1><p>画面ごとにA・B・Cの順番を変えました。今回の回答だけで好みは確定しません。</p><div class="card">'+styles.map((s,k)=>row('<span>'+s+'</span>','<b class="nowrap">'+counts[k]+' 回</b>','detail')).join('')+'<small>1案を選んだ回答のみ集計</small></div>'+
 r.items.map(x=>'<div class="detail">'+row('<strong>'+x.title+'</strong>','<span class="badge">'+x.choice+'</span>')+'<p>'+(styles[picked(x)]||'1案に絞らず記録')+'</p>'+(x.memo?'<p class="memo">'+esc(x.memo)+'</p>':'')+'<details><summary>各案の特徴</summary>'+x.order.map((s,k)=>'<p>'+names[k]+'　'+styles[s]+'</p>').join('')+'</details></div>').join('')+
 button('again',db.run?'進行中の比較に戻る':'もう一度比較する')+button('remove','この記録を削除','link danger'));
 $('again').onclick=show;$('remove').onclick=()=>confirmDelete('この記録',()=>{db.history=db.history.filter(v=>v.id!==r.id);save();historyList();});
}
function historyList(){
 mount('<h1>画面比較の履歴</h1><p>このブラウザ内にだけ保存します。サイトデータを消すと記録も消えます。</p><div class="block">'+button('back',db.run?'比較に戻る':'新しく比較する')+'</div>'+
 (db.history.length?db.history.map((r,i)=>button('h'+i,date(r)+'　'+r.items.length+'画面の結果','card entry')).join(''):'<p class="card">完了した画面比較はありません。</p>')+'<p>ボタンの記録は下のリンクから「履歴」を開いてください。</p>');
 $('back').onclick=show;db.history.forEach((r,i)=>$('h'+i).onclick=()=>result(r));
}
$('history').onclick=historyList;
if(db.run)show();else if(db.history.length)result(db.history[0]);else start();
