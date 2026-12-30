'use strict';
const $=id=>document.getElementById(id);
const labels=['Premium Dark','Liquid Glass','Vibrant Gradient','Futuristic','Bento Grid','Data Art'];
const letters='ABCDEF', days='月火水木金土日', key='taste.gallery.v1';
const data=[[32,44,36,52,57,50,66],[50,45,40,46,36,48,42]];
const yen=n=>'¥'+(n*1000).toLocaleString('ja-JP');
const sum=a=>a.reduce((s,v)=>s+v,0);
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let db={past:[],draft:null},week=0,day=6;
try{db=JSON.parse(localStorage.getItem(key))||db;}catch{$('warning').hidden=false;}
function save(){try{localStorage.setItem(key,JSON.stringify(db));$('warning').hidden=true;}catch{$('warning').hidden=false;}}
$('retry').onclick=save;
function graph(i,a,total,delta){
 const pts=a.map((v,j)=>[24+42*j,146-v*1.9]);
 const accents=['#f4c887','#fff','#ffdd84','#54fff0','#7655d3','#ffe9ce'];
 const c=accents[i];
 let svg='<defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="'+c+'" stop-opacity=".58"/><stop offset="1" stop-color="'+c+'" stop-opacity=".01"/></linearGradient><linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff077"/><stop offset="1" stop-color="#ff706c"/></linearGradient></defs>';
 const x=pts[day][0];
 if(i===5){
   svg+='<g class="petals">'+a.map((v,j)=>Array.from({length:9},(_,k)=>{
     const angle=(j*9+k-4)*360/63;
     return '<path d="M150 52V'+(52-v*.66)+'" stroke="hsl('+(j*37+8)+' 95% 73%)" stroke-width="4.1" stroke-linecap="round" opacity="'+(day===j?1:.54)+'" transform="rotate('+angle+' 150 112)"/>';
   }).join('')).join('')+'</g><g text-anchor="middle" fill="#fff4da"><text x="150" y="94" font-size="12">週間売上</text><text x="150" y="120" font-size="21" font-weight="700">'+total+'</text><text x="150" y="140" font-size="12">前週比 '+delta+'</text></g>';
 }else{
   svg+=[28,85,142].map(y=>'<path d="M10 '+y+'H290" stroke="currentColor" opacity=".19" stroke-dasharray="3 4"/>').join('');
   if(i===2||i===4){
     svg+='<g class="rise">'+pts.map(([xx,y],j)=>'<rect x="'+(xx-14)+'" y="'+y+'" width="28" height="'+(146-y)+'" rx="'+(i===2?14:6)+'" fill="'+(i===2?'url(#sun)':day===j?'#34225e':'#ad9bf1')+'" opacity="'+(day===j||i===4?1:.6)+'"/>').join('')+'</g>';
   }else{
     let line='M'+pts[0].join(' ');
     pts.slice(1).forEach(([xx,y],j)=>{const last=pts[j][1];line+=i===3?' L'+xx+' '+y:' C'+(xx-20)+' '+last+' '+(xx-22)+' '+y+' '+xx+' '+y;});
     svg+='<g class="trace"><path d="'+line+'V146H24Z" fill="url(#area)"/><path d="'+line+'" fill="none" stroke="'+c+'" stroke-width="3.2"/></g><path d="M'+x+' 9V146" stroke="'+c+'" stroke-dasharray="3 4" opacity=".72"/>';
     svg+=pts.map(([xx,y],j)=>'<circle cx="'+xx+'" cy="'+y+'" r="'+(j===day?6:3)+'" fill="'+c+'" stroke="'+(j===day?'#253452':'none')+'" stroke-width="2"/>').join('');
   }
   svg+=pts.map(([xx,y],j)=>'<rect class="plot" data-point="'+j+'" x="'+(xx-21)+'" y="0" width="42" height="150" fill="transparent"/>').join('');
 }
 return '<svg class="graph" viewBox="0 0 300 '+(i===5?'224':'150')+'" preserveAspectRatio="'+(i===5?'xMidYMid meet':'none')+'" role="img" aria-label="月曜から日曜の売上、千円単位で'+a.join('、')+'">'+svg+'</svg>';
}
function scene(){
 const i=db.draft.index,a=data[week],total=yen(sum(a)),delta=week?'−3.2%':'+9.8%';
 const area=$('scene');area.className=letters[i].toLowerCase();
 area.innerHTML='<div class="week"><strong>売上レポート</strong><div>'+['今週','先週'].map((v,j)=>'<button data-week="'+j+'" aria-pressed="'+(week===j)+'">'+v+'</button>').join('')+'</div></div>'+
 '<div class="stat"><div><small>週間売上</small><strong>'+total+'</strong></div><div class="change"><small>前週比</small>'+delta+'</div></div>'+
 '<div class="chart">'+graph(i,a,total,delta)+'<div class="days">'+[...days].map((v,j)=>'<button data-day="'+j+'" aria-label="'+v+'曜日" aria-pressed="'+(day===j)+'">'+v+'</button>').join('')+'</div></div>'+
 '<div class="metrics" aria-live="polite"><div><small>'+days[day]+'曜日の売上</small><strong>'+yen(a[day])+'</strong></div><div><small>週間売上の割合</small><strong>'+(a[day]*100/sum(a)).toFixed(1)+'%</strong></div></div>';
 area.querySelectorAll('[data-day],[data-point],[data-week]').forEach(b=>b.onclick=()=>{
   if(b.hasAttribute('data-week'))week=+b.dataset.week;else day=Number(b.dataset.day??b.dataset.point);
   scene();area.querySelector(b.hasAttribute('data-week')?'[data-week="'+week+'"]':'[data-day="'+day+'"]').focus({preventScroll:true});
 });
}
function mount(html,cls=''){
 $('app').className=cls;$('app').innerHTML=html;window.scrollTo(0,0);
}
function compare(){
 const d=db.draft??={index:0,seen:[],style:'',read:'',memo:''};
 mount('<section><h1>売上ダッシュボード</h1><div class="track"><span>6つのデザインを比較</span><span id="count" class="badge"></span></div><div class="seg" role="group" aria-label="デザインを切り替える">'+[...letters].map(l=>'<button>'+l+'</button>').join('')+'</div></section><section id="scene" aria-label="売上のサンプル"></section><section id="vote"><p id="guide" role="status"></p><div id="panel" hidden><h2>見た目が好きなのは？</h2><div id="style" class="votes"></div><h2>数字を読み取りやすいのは？</h2><div id="read" class="votes"></div><details><summary>理由をメモ（任意）</summary><textarea aria-label="理由をメモ" id="memo" maxlength="500"></textarea></details><button id="done" class="primary">結果を見る</button></div><p class="small" style="margin-top:14px">サンプルデータ ・ 週と曜日を切り替えられます</p></section>','gallery');
 const options=[...letters,'差を感じない','該当なし'];
 function mark(){
  for(const k of ['style','read'])Array.from($(k).children).forEach(el=>el.setAttribute('aria-pressed',String(d[k]===el.textContent)));
  $('done').disabled=!(d.style&&d.read);
 }
 for(const k of ['style','read'])options.forEach(v=>{
  const b=document.createElement('button');b.textContent=v;b.onclick=()=>{d[k]=v;mark();save();};$(k).append(b);
 });
 $('memo').value=d.memo;$('memo').oninput=e=>{d.memo=e.target.value;save();};
 const seg=document.querySelectorAll('.seg button');
 function open(i){
   d.index=i;if(!d.seen.includes(i))d.seen.push(i);
   seg.forEach((b,j)=>{b.classList.toggle('visited',d.seen.includes(j));b.setAttribute('aria-pressed',String(i===j));});
   $('count').textContent=d.seen.length+' / 6';
   $('panel').hidden=d.seen.length<6;
   $('guide').textContent=$('panel').hidden?'上のA〜Fをすべて開くと回答できます。':'';
   scene();save();
 }
 seg.forEach((b,j)=>b.onclick=()=>open(j));open(d.index);mark();
 $('done').onclick=()=>{d.date=Date.now();db.past.unshift(d);db.draft=null;save();result(d);};
}
const date=d=>new Date(d.date).toLocaleString('ja-JP',{dateStyle:'short',timeStyle:'short'});
const label=v=>labels[letters.indexOf(v)]?v+'　'+labels[letters.indexOf(v)]:v;
function result(d){
 mount('<div class="tagline">'+date(d)+'</div><h1>今回の選択</h1><div class="card"><p>見た目が好き</p><strong>'+label(d.style)+'</strong><hr style="border:0;border-top:1px solid #ddd;margin:16px 0"><p>数字が読みやすい</p><strong>'+label(d.read)+'</strong></div>'+(d.memo?'<p class="memo">'+safe(d.memo)+'</p>':'')+
 '<details><summary>6案のデザイン名</summary>'+labels.map((v,i)=>'<p>'+letters[i]+'　'+v+'</p>').join('')+'</details><div class="block"><button class="primary" id="again">'+(db.draft?'比較に戻る':'もう一度比較する')+'</button><button class="link" id="copy">結果をコピー</button><button class="link danger" id="remove">この記録を削除</button></div>');
 $('again').onclick=compare;
 $('copy').onclick=async()=>{
   const text=['売上ダッシュボード','見た目　'+label(d.style),'読みやすさ　'+label(d.read),d.memo].join('\n');
   try{await navigator.clipboard.writeText(text);$('copy').textContent='コピーしました';}catch{const t=document.createElement('textarea');t.value=text;t.readOnly=true;$('copy').replaceWith(t);t.select();}
 };
 $('remove').onclick=()=>{if(confirm('この結果とメモを削除しますか？')){db.past=db.past.filter(v=>v!==d);save();historyPage();}};
}
function historyPage(){
 mount('<h1>売上ダッシュボードの履歴</h1><p>回答はこのブラウザに保存されます。以前の課題は画面下部から開けます。</p><div class="block"><button class="primary" id="again">比較へ</button></div>'+(db.past.length?db.past.map(d=>'<button class="entry card">'+date(d)+'<small>見た目　'+d.style+'　読みやすさ　'+d.read+'</small></button>').join(''):'<p>完了した比較はありません。</p>'));
 document.querySelectorAll('.entry').forEach((el,i)=>el.onclick=()=>result(db.past[i]));$('again').onclick=compare;
}
$('history').onclick=historyPage;
if(db.draft||!db.past.length)compare();else result(db.past[0]);
