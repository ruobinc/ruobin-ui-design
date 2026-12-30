'use strict';
const $=id=>document.getElementById(id);
const labels=['Dark × Vibrant','Gradient × Glass','Neon Glow','Gradient Charts','Futuristic × Glass','Vibrant × Futuristic'];
const letters='ABCDEF', days='月火水木金土日', key='taste.business.v1';
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let db={past:[],draft:null};
try{db=JSON.parse(localStorage.getItem(key))||db;}catch{$('warning').hidden=false;}
function save(){try{localStorage.setItem(key,JSON.stringify(db));$('warning').hidden=true;}catch{$('warning').hidden=false;}}
$('retry').onclick=save;
const stores=['全体','店舗','EC'], cats=['ウェア','シューズ','小物'];
const sum=a=>a.reduce((s,v)=>s+v,0);
const money=v=>'¥'+v.toLocaleString('ja-JP');
const pct=v=>v.toFixed(1)+'%';
const base=[[32,44,36,52,57,50,66],[50,45,40,46,36,48,42],[34,43,49,37,44,57,53]];
const records=base.flatMap((week,w)=>week.flatMap((v,j)=>{
 const store=Math.round(v*(.48+((j*3+w)%7)*.042));
 return [store,v-store].map((n,k)=>{
  const a=Math.round(n*(.39+.07*k+.02*((j+w)%4))),b=Math.round(n*(.37-.06*k));
  return {w,j,channel:k+1,amount:n*1000,orders:Math.round(n/(3.3+.45*k+.15*((j+w)%5))),mix:[a,b,n-a-b].map(x=>x*1000)};
 });
}));
function totals(w,ch){
 const rows=records.filter(r=>r.w===w&&(!ch||r.channel===ch));
 const amount=sum(rows.map(r=>r.amount)),orders=sum(rows.map(r=>r.orders));
 return {amount,orders,average:Math.round(amount/orders),daily:[...days].map((_,j)=>sum(rows.filter(r=>r.j===j).map(r=>r.amount))),mix:cats.map((_,i)=>sum(rows.map(r=>r.mix[i])))};
}
function delta(a,b){return (a>b?'+':'')+pct((a/b-1)*100);}
function trend(now,prev,j,i){
 const max=Math.ceil(Math.max(...now,...prev)/10000)*10000;
 const y=n=>110-99*n/max;
 const coords=values=>values.map((v,k)=>[20+k*40,y(v)]);
 const line=values=>coords(values).map(([x,v],k)=>(k?'L':'M')+x+','+v).join(' ');
 const cols=coords(now).map(([x,v],k)=>'<rect x="'+(x-11)+'" y="'+v+'" rx="5" width="22" height="'+(110-v)+'" fill="url(#bar)" opacity="'+(j===k?1:.76)+'"/>').join('');
 const curve='<path d="'+line(now)+'L260 110H20 110Z" fill="url(#area)"/><path class="ink" d="'+line(now)+'" stroke="url(#grad)" stroke-width="3.2" fill="none" stroke-linejoin="round"/>';
 return '<svg class="sales" viewBox="0 0 280 114" preserveAspectRatio="none" role="img" aria-label="月曜日から日曜日の売上 '+now.map(money).join('、')+'"><defs>'+
 '<linearGradient id="grad"><stop stop-color="var(--p)"/><stop offset=".52" stop-color="var(--q)"/><stop offset="1" stop-color="var(--r)"/></linearGradient>'+
 '<linearGradient id="bar" x2="0" y2="1"><stop stop-color="var(--p)"/><stop offset="1" stop-color="var(--q)"/></linearGradient>'+
 '<linearGradient id="area" x2="0" y2="1"><stop stop-color="var(--p)" stop-opacity=".45"/><stop offset="1" stop-color="var(--q)" stop-opacity=".04"/></linearGradient></defs>'+
 [11,44,77,110].map(v=>'<path d="M0 '+v+'h280" stroke="#ffffff30" stroke-dasharray="2 3"/>').join('')+
 (i===3||i===1?cols:curve)+
 '<path d="'+line(prev)+'" stroke="#ffffffb0" stroke-dasharray="4 4" stroke-width="1.6" fill="none"/>'+
 '<path d="M'+(20+40*j)+' 2v108" stroke="#ffffff80" stroke-dasharray="3 3"/>'+
 coords(now).map(([x,v],k)=>'<circle cx="'+x+'" cy="'+v+'" r="'+(j===k?5:2.4)+'" fill="var(--p)" stroke="#151528" stroke-width="1.5"/><rect x="'+(x-20)+'" width="40" height="114" fill="transparent" data-j="'+k+'"/>').join('')+'</svg>';
}
function group(values,key,v){
 return '<div class="control">'+values.map((s,k)=>'<button data-'+key+'="'+k+'" aria-pressed="'+(k===v)+'">'+s+'</button>').join('')+'</div>';
}
function scene(){
 const d=db.draft;
 const {index:i,w=0,ch=0,j=6}=d,t=totals(w,ch),prev=totals(w+1,ch);
 const panel=$('scene');panel.className='design variant'+i;
 const x=t.mix[0]*100/t.amount,z=x+t.mix[1]*100/t.amount;
 panel.innerHTML='<div class="filters">'+group(['今週','先週'],'w',w)+group(stores,'ch',ch)+'</div>'+
 '<div class="numbers">'+[['売上','amount'],['注文数','orders'],['客単価','average']].map(([s,k])=>'<div class="tile"><span>'+s+'</span><b>'+(k==='orders'?t[k]+'件':money(t[k]))+'</b><small>前週比 '+delta(t[k],prev[k])+'</small></div>').join('')+'</div>'+
 '<section class="tile plotbox"><div class="caption"><strong>日別売上</strong><span class="dash">前週</span><b aria-live="polite">'+days[j]+'曜　'+money(t.daily[j])+'</b></div>'+
 trend(t.daily,prev.daily,j,i)+group([...days],'j',j)+'</section>'+
 '<section class="tile categories"><strong>商品別売上</strong><div class="mix"><div class="wheel" aria-hidden="true" style="background:conic-gradient(var(--p) '+x+'%,var(--q) '+x+'% '+z+'%,var(--r) '+z+'%)"></div><div class="rows">'+cats.map((s,k)=>'<div><i></i><span>'+s+'</span><b>'+money(t.mix[k])+'</b><span>'+pct(100*t.mix[k]/t.amount)+'</span></div>').join('')+'</div></div></section>';
 panel.querySelectorAll('[data-ch],[data-w],[data-j]').forEach(el=>el.onclick=()=>{
   const k=Object.keys(el.dataset)[0];d[k]=Number(el.dataset[k]);save();scene();
   panel.querySelector('button[data-'+k+'="'+d[k]+'"]').focus({preventScroll:true});
 });
}
function mount(html,cls=''){
 $('app').className=cls;$('app').innerHTML=html;window.scrollTo(0,0);
}
function compare(){
 const d=db.draft??={index:0,seen:[],style:'',read:'',memo:''};
 mount('<section><h1>営業レポート</h1><div class="track"><span>売上を6案で比較</span><span id="count" class="badge"></span></div><div class="seg" role="group" aria-label="デザインを切り替える">'+[...letters].map(l=>'<button>'+l+'</button>').join('')+'</div></section><section id="scene" aria-label="売上のサンプル"></section><section id="vote"><p id="guide" role="status"></p><div id="panel" hidden><h2>見た目が好きなのは？</h2><div id="style" class="votes"></div><h2>数字を読み取りやすいのは？</h2><div id="read" class="votes"></div><details><summary>気に入った点・気になる点（任意）</summary><textarea aria-label="理由をメモ" id="memo" maxlength="500"></textarea></details><button id="done" class="primary">結果を見る</button></div><p class="small" style="margin-top:14px">架空のデータです。週・販売経路・曜日を切り替えてください。</p></section>','gallery');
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
   $('guide').textContent=$('panel').hidden?'A〜Fをすべて開くと回答できます。':'';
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
   const text=['営業レポート v4','見た目　'+label(d.style),'読みやすさ　'+label(d.read),d.memo].join('\n');
   try{await navigator.clipboard.writeText(text);$('copy').textContent='コピーしました';}catch{const t=document.createElement('textarea');t.value=text;t.readOnly=true;$('copy').replaceWith(t);t.select();}
 };
 $('remove').onclick=()=>{if(confirm('この結果とメモを削除しますか？')){db.past=db.past.filter(v=>v!==d);save();historyPage();}};
}
function historyPage(){
 mount('<h1>営業レポートの履歴</h1><p>回答はこのブラウザに保存されます。以前の課題は画面下部から開けます。</p><div class="block"><button class="primary" id="again">比較へ</button></div>'+(db.past.length?db.past.map(d=>'<button class="entry card">'+date(d)+'<small>見た目　'+d.style+'　読みやすさ　'+d.read+'</small></button>').join(''):'<p>完了した比較はありません。</p>'));
 document.querySelectorAll('.entry').forEach((el,i)=>el.onclick=()=>result(db.past[i]));$('again').onclick=compare;
}
$('history').onclick=historyPage;
if(db.draft||!db.past.length)compare();else result(db.past[0]);
