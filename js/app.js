{
const $=i=>document.getElementById(i);
// # урок|тема   ## підтема|id   слово|читання|переклад|синонім   (лише слово = повтор з іншого уроку)
const LES=[],W={},IDS={all:[]},TOP={};
{let L,k;for(const l of WORDS.trim().split('\n')){
  const p=l.replace(/^#+ /,'').split('|');
  if(l.startsWith('## ')){k=p[1]||`l${L.n}-${L.sets.length}`;IDS[k]=[];TOP[k]=L;L.sets.push([k,p[0]])}
  else if(l.startsWith('# ')){L={n:+p[0],t:p[1],sets:[]};LES.push(L)}
  else{IDS[k].push(p[0]);if(p[2])W[p[0]]={j:p[0],r:p[1],u:p[2],alt:p[3]}}
}}
// теми: усі слова з усіх уроків, згруповані за змістом
const THS=[];
{let L;for(const l of THEMES.trim().split('\n')){
  if(l.startsWith('## '))L.sets.push([`t${L.n}-${L.sets.length}`,l.slice(3)]);
  else if(l.startsWith('# '))THS.push(L={n:THS.length+1,t:l.slice(2),sets:[]});
  else{const k=L.sets[L.sets.length-1][0];IDS[k]=l.split(' ');TOP[k]=L}
}}
for(const [p,G] of [['u',LES],['t',THS]])for(const L of G){L.id=p+L.n;IDS[L.id]=[...new Set(L.sets.flatMap(s=>IDS[s[0]]))];TOP[L.id]=L}
IDS.all=[...new Set(LES.flatMap(L=>IDS[L.id]))];
const G=()=>S.by=='t'?THS:LES;
const MODES=[['cards','Картки'],['pairs','Пари'],['quiz','Тест'],['list','Список']];
const stage=$('stage'),KEY='jp-l22';
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<11||n%100>14)?b:c;
let S={mode:'cards',by:'l',last:{l:'u22',t:'t1'},set:'u22',part:true,ua:false,furi:true,roma:false,fresh:false,open:false,known:{},g:null},timer=0,voice=null;

const save=()=>{try{const {g,...r}=S;localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}};
// ромаджі за Гепберном: довгі голосні подвоюються, частки は, へ, を читаються wa, e, o
const RO={};
{const row=(k,v)=>{const a=v.split(' ');[...k].forEach((c,i)=>RO[c]=a[i])};
row('あいうえおかきくけこさしすせそたちつてと','a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to');
row('なにぬねのはひふへほまみむめもやゆよらりるれろわをん','na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n');
row('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ','ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po')}
const SP={'お名前は？':'おなまえ わ','どこから来ましたか':'どこ から きました か','こちらは…です':'こちら わ…です','私も元気です':'わたし も げんきです','調子はどう？':'ちょうし わ どう','最近はどう？':'さいきん わ どう','お仕事は何ですか':'おしごと わ なんですか','趣味は何ですか':'しゅみ わ なんですか','これは何ですか':'これ わ なんですか','あの人は誰ですか':'あの ひと わ だれですか','こんにちは':'こんにちわ','こんばんは':'こんばんわ','どこへ':'どこ え','うちへ帰ります':'うち え かえります','ちょっと疲れた':'ちょっと つかれた','とても疲れた':'とても つかれた','ちょっと眠いです':'ちょっと ねむいです','ちょっと病気です':'ちょっと びょうきです','ちょっと高かった':'ちょっと たかかった','ありがとうございます':'ありがとう ございます','おはようございます':'おはよう ございます','どうぞよろしく':'どうぞ よろしく','よろしくお願いします':'よろしく おねがい します','こちらこそよろしく':'こちらこそ よろしく','ごちそうさまでした':'ごちそうさま でした','早口言葉':'はやくち ことば','大学の先生':'だいがく の せんせい','女の人':'おんな の ひと','男の人':'おとこ の ひと','男の子':'おとこ の こ','素敵な所':'すてきな ところ','好きじゃない':'すき じゃない','今何時ですか':'いま なんじですか','どこも行きません':'どこ も いきません','何も食べません':'なに も たべません','誰もいません':'だれ も いません','何が好きですか':'なに が すきですか','〜に住んでいます':'に すんで います','仕事の後':'しごと の あと','いろいろな物':'いろいろな もの','火をつけます':'ひ を つけます','テーブルの上に':'テーブル の うえ に','次の日':'つぎ の ひ','桜の木':'さくら の き','そうじゃありません':'そう じゃ ありません','お世話になります':'おせわ に なります','と思う':'と おもう','とてもいい':'とても いい','翻訳してください':'ほんやく して ください','心配しないでください':'しんぱい しないで ください','脱いでください':'ぬいで ください','入ってください':'はいって ください','使ってください':'つかって ください','東京スカイツリー':'とうきょう スカイツリー','プレーンヨーグルト':'プレーン ヨーグルト','練習しましょう':'れんしゅう しましょう','失礼します':'しつれい します','勉強します':'べんきょう します','掃除します':'そうじ します','洗濯します':'せんたく します','紹介します':'しょうかい します','翻訳しましょう':'ほんやく しましょう','これをお願いします':'これ を おねがい します','観葉植物':'かんよう しょくぶつ','電気スタンド':'でんき スタンド','自動販売機':'じどう はんばいき','ある日':'ある ひ','その後':'その あと','起きませんでした':'おきません でした','働きませんでした':'はたらきません でした','ショッピングモール':'ショッピング モール','いっていらっしゃい':'いって いらっしゃい'};
const kr=t=>{
  t=t.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/を/g,' を ').replace(/(です[かねが]?)$/,' $1');
  let o='',dbl=false;
  for(let i=0;i<t.length;i++){
    const c=t[i],n=t[i+1]||' ';let x;
    if(c=='っ'){dbl=true;continue}
    if(c=='ー'){o+=/[aiueo]$/.test(o)?o.slice(-1):'';continue}
    const y='ゃゅょ'.indexOf(n),v='ぁぃぅぇぉ'.indexOf(n);
    if(y>=0&&RO[c]){const b=RO[c].slice(0,-1);x=(/(sh|ch|j)$/.test(b)?b:b+'y')+'auo'[y];i++}
    else if(v>=0&&(RO[c]||c=='ゔ')){x=(c=='う'?'w':c=='ゔ'?'v':RO[c].slice(0,-1))+'aiueo'[v];i++}
    else x=RO[c]??({'・':' / ','、':', '}[c]??c);
    if(c=='ん'&&/[あいうえおやゆよ]/.test(n))x="n'";
    if(dbl){x=(x.startsWith('ch')?'t':x[0])+x;dbl=false}
    o+=x;
  }
  return o.replace('？','').replace(/ +/g,' ').trim();
};
const ro=j=>{const w=W[j];return w.ro??=kr(SP[j]||w.r||w.j)+(w.alt?' / '+kr(w.alt):'')};
const ja=j=>{const w=W[j];return `<span class="ja" lang="ja">${S.furi&&w.r?`<small>${w.r}</small>`:''}${w.j}${w.alt?'／'+w.alt:''}${S.roma?`<i lang="ja-Latn">${ro(j)}</i>`:''}</span>`};
const ua=j=>`<span class="ua">${W[j].u}</span>`;
const front=j=>S.ua?ua(j):ja(j),back=j=>S.ua?ja(j):ua(j);
const sayBtn=j=>voice?`<button class="b say" data-a="say" data-v="${j}" aria-label="Послухати вимову"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zM15 8.5a5 5 0 0 1 0 7l1.4 1.4a7 7 0 0 0 0-9.8zM18 5.6a9 9 0 0 1 0 12.8l1.4 1.4a11 11 0 0 0 0-15.6z"/></svg></button>`:'';
const say=j=>{if(!voice)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(W[j].r?W[j].r.split('・')[0]:j);u.lang='ja-JP';u.voice=voice;u.rate=.85;speechSynthesis.speak(u)};
const PART=20;
const pool=()=>IDS[S.set].filter(j=>!S.fresh||!S.known[j]);

function start(ids){
  clearTimeout(timer);
  let p=ids||pool(),seen=S.g&&S.g.seen||[],all=p.length;
  if(!ids&&S.part&&(S.mode=='cards'||S.mode=='quiz')&&all>PART+5){
    // спершу невивчені, яких ще не було, далі решта
    if(p.every(j=>seen.includes(j)))seen=[];
    const rank=j=>(seen.includes(j)?2:0)+(S.known[j]?1:0);
    p=mix(p).sort((a,b)=>rank(a)-rank(b)).slice(0,PART);seen=[...new Set([...seen,...p])];
  }
  const more=all>p.length&&!ids;
  if(S.mode=='cards')S.g={q:mix(p),n:p.length,ok:0,miss:[],on:false,past:[],seen,more};
  if(S.mode=='quiz'){S.g={q:mix(p),n:p.length,ok:0,miss:[],pick:null,seen,more};options()}
  if(S.mode=='pairs')deal(p);
  if(S.mode=='list')S.g={};
  draw();
}
function options(){
  const g=S.g,j=g.q[0];if(!j)return;
  // спершу хибні варіанти з тієї ж теми, щоб було не надто легко
  const near=()=>mix(G().flatMap(L=>L.sets).map(s=>s[0]).filter(k=>IDS[k].includes(j)&&(S.set=='all'||TOP[k]==TOP[S.set]))).flatMap(k=>mix(IDS[k]));
  const opt=[j];for(const x of [...near(),...mix(IDS.all)]){if(opt.length>3)break;if(opt.every(o=>o!=x&&W[o].u!=W[x].u))opt.push(x)}
  g.opt=mix(opt);g.pick=null;
}
function deal(p){
  const old=S.g&&S.g.seen||[];let left=p.filter(j=>!old.includes(j)),seen=old;
  if(!left.length){left=p;seen=[]}
  const six=[];for(const j of mix(left))if(six.length<6&&six.every(x=>W[x].u!=W[j].u))six.push(j);
  S.g={t:mix(six.flatMap(j=>[[j,0],[j,1]])),sel:[],done:[],moves:0,bad:false,seen:[...seen,...six],n:six.length};
}
const top=(t,done,n,x='')=>`<div class="top"><span>${t}</span>${x}</div><div class="bar"><i style="width:${n?done/n*100:0}%"></i></div>`;
const empty=()=>`<div class="end"><svg viewBox="0 0 170 100" aria-hidden="true"><use href="#cat"/></svg><h2>Тут усе вивчено</h2><p>Обери іншу тему або прибери позначку «Лише невивчені».</p></div>`;

function draw(){
  const kn=IDS.all.filter(j=>S.known[j]).length;
  {const c=IDS[S.set],k=c.filter(j=>S.known[j]).length;$('prog').textContent=`Вивчено ${kn} з ${IDS.all.length}`+(S.set=='all'?'':`, тут ${k} з ${c.length}`)}
  $('modes').innerHTML=MODES.map(([k,t])=>`<button data-a="mode" data-v="${k}" aria-pressed="${S.mode==k}">${t}</button>`).join('');
const L=TOP[S.set],i=G().indexOf(L),T=S.by=='t';
  for(const b of $('views').children)b.setAttribute('aria-pressed',b.dataset.v==S.by);
  if($('lesson').dataset.by!=S.by){$('lesson').dataset.by=S.by;$('lesson').setAttribute('aria-label',T?'Тема':'Урок');$('prev').setAttribute('aria-label',T?'Попередня тема':'Попередній урок');$('next').setAttribute('aria-label',T?'Наступна тема':'Наступний урок');
    $('lesson').innerHTML=`<option value="all">${T?'Усі теми разом':'Усі уроки разом'}</option>`+G().map(L=>`<option value="${L.id}">${T?'':`Урок ${L.n}. `}${L.t}</option>`).join('')}
  $('lesson').value=L?L.id:'all';$('prev').disabled=i==0;$('next').disabled=!L;
  $('sets').hidden=!L;
  $('sets').innerHTML=L?[[L.id,T?'Уся тема':'Увесь урок'],...L.sets].map(([k,t])=>`<button data-a="set" data-v="${k}" aria-pressed="${S.set==k}">${t} <small>${IDS[k].length}</small></button>`).join(''):'';
  const sb=$('sets'),cur=sb.querySelector('[aria-pressed=true]');if(cur)sb.scrollLeft=cur.offsetLeft-sb.offsetLeft-60;
  $('o-ua').checked=S.ua;$('o-furi').checked=S.furi;$('o-roma').checked=S.roma;$('o-new').checked=S.fresh;$('o-open').checked=S.open;$('o-part').checked=S.part;
  $('l-open').hidden=S.mode!='pairs';$('l-part').hidden=S.mode=='pairs'||S.mode=='list'||IDS[S.set].length<=PART+5;
  $('o-ua').parentNode.hidden=S.mode=='pairs'||S.mode=='list';
  const g=S.g;
  if(S.mode=='list')return list();
  if(S.mode=='pairs')return g.n?pairs():stage.innerHTML=empty();
  if(!g.n)return stage.innerHTML=empty();
  const j=g.q[0],done=g.n-new Set(g.q).size;
  if(!j){
    const m=g.miss.length;
    stage.innerHTML=`<div class="end"><svg viewBox="0 0 170 100" aria-hidden="true"><use href="#cat"/></svg><h2>${m?'Колоду пройдено':'Без жодної помилки!'}</h2><p>З першого разу: ${g.n-m} з ${g.n}.${m?` Варто повторити ${m} ${plural(m,'слово','слова','слів')}.`:''}</p><div class="row">${m?'<button class="b p" data-a="hard">Повторити складні</button>':''}<button class="b${m?'':' p'}" data-a="again">${g.more?'Наступні слова':'Почати знову'}</button></div></div>`;return;
  }
  if(S.mode=='cards'){
    stage.innerHTML=top(`${done} з ${g.n}`,done,g.n,`<button class="b" data-a="undo" ${g.past.length?'':'hidden'}>Назад</button>`)+
    `<button id="flip" data-a="flip" class="${g.on?'on':''}" aria-label="Перевернути картку"><span><span class="face" aria-hidden="${g.on}">${front(j)}<em>Натисни, щоб перевернути</em></span><span class="face bk" aria-hidden="${!g.on}">${back(j)}</span></span></button>
    <div class="row"><button class="b" data-a="no">Ще вчу</button><span id="sp" ${S.ua&&!g.on?'hidden':''}>${sayBtn(j)}</span><button class="b p" data-a="yes">Знаю</button></div>`;
  }else{
    stage.innerHTML=top(`${done} з ${g.n}`,done,g.n)+`<div class="q">${front(j)}</div><div id="ans">${g.opt.map(o=>`<button data-a="pick" data-v="${o}" ${g.pick?'disabled':''} class="${g.pick?(o==j?'yes':o==g.pick?'no':''):''}">${back(o)}</button>`).join('')}</div>
    <div class="row">${S.ua&&!g.pick?'':sayBtn(j)}${g.pick&&g.pick!=j?'<button class="b p" data-a="next" id="nx">Далі</button>':''}</div>`;
    if($('nx'))$('nx').focus({preventScroll:true});
  }
}
function pairs(){
  const g=S.g,win=g.done.length==g.n;
  stage.innerHTML=top(`Пар: ${g.done.length} з ${g.n}`,g.done.length,g.n,`<span>Ходів: ${g.moves}</span>`)+
  `<div id="grid" class="${S.roma?'ro':''}">${g.t.map(([j,s],i)=>{const d=g.done.includes(j),on=g.sel.includes(i),show=S.open||d||on;return `<button data-a="tile" data-v="${i}" class="${!s&&(j.length>6||S.roma&&ro(j).length>14)?'long ':''}${d?'done':on?(g.bad?'bad':'sel'):show?'':'shut'}" ${d?'disabled':''} ${show?'':`aria-label="Закрита картка ${i+1}"`}>${show?(s?ua(j):ja(j)):''}</button>`}).join('')}</div>
  <div class="row"><button class="b${win?' p':''}" data-a="deal">${win?'Наступні слова':'Роздати інші слова'}</button></div>`;
}
function list(){
  if(!$('find'))stage.innerHTML='<input id="find" type="search" placeholder="Пошук японською або українською" aria-label="Пошук слова" autocomplete="off"><div id="list"></div>';
  const f=$('find').value.trim().toLowerCase().replace(/['ʼ]/g,'’'),L=TOP[S.set];
  const parts=S.set=='all'?G().map(L=>[L.id,(S.by=='t'?'':`Урок ${L.n}. `)+L.t]):L.id==S.set?L.sets:[L.sets.find(s=>s[0]==S.set)];
  const shown=new Set();
  $('list').innerHTML=parts.map(([k,t])=>{
    const ws=IDS[k].filter(j=>!shown.has(j)&&(!S.fresh||!S.known[j])).map(j=>W[j]).filter(w=>[w.j,w.r,w.u,w.alt||'',ro(w.j)].join(' ').toLowerCase().includes(f));
    ws.forEach(w=>shown.add(w.j));
    return ws.length?`<h2>${t} <small>${ws.length}</small></h2><ul>`+ws.map(w=>`<li>${ja(w.j)}<span>${w.u}</span>${voice?sayBtn(w.j).replace('b say','say'):'<span></span>'}<button data-a="know" data-v="${w.j}" aria-pressed="${!!S.known[w.j]}">${S.known[w.j]?'Знаю':'Ще вчу'}</button></li>`).join('')+'</ul>':''}).join('')||'<p>Нічого не знайдено</p>';
}
function answer(ok){ // картки
  const g=S.g,j=g.q[0];if(!j)return;
  g.past.push({q:[...g.q],miss:[...g.miss],k:!!S.known[j],j});
  g.q.shift();
  if(ok){if(!g.miss.includes(j))S.known[j]=1}
  else{delete S.known[j];if(!g.miss.includes(j))g.miss.push(j);g.q.splice(Math.min(4,g.q.length),0,j)}
  g.on=false;save();draw();
}
function flip(){
  const g=S.g;g.on=!g.on;const f=$('flip');f.classList.toggle('on',g.on);
  const a=f.querySelectorAll('.face');a[0].ariaHidden=String(g.on);a[1].ariaHidden=String(!g.on);
  if(S.ua)$('sp').hidden=!g.on;
}
function nextQ(){
  clearTimeout(timer);const g=S.g,j=g.q.shift();
  if(g.pick!=j)g.q.splice(Math.min(4,g.q.length),0,j);
  options();draw();
}
const A={
  mode(v){S.mode=v;S.g=null;save();start()},
  view(v){if(v==S.by)return;S.by=v;A.set(S.last[v])},
  set(v){S.set=v;S.last[S.by]=v;S.g=null;save();start()},
  flip,yes(){answer(true)},no(){answer(false)},
  undo(){const p=S.g.past.pop();S.g.q=p.q;S.g.miss=p.miss;S.g.on=false;p.k?S.known[p.j]=1:delete S.known[p.j];save();draw()},
  again(){start()},step(v){const g=G(),i=g.indexOf(TOP[S.set]),L=i<0?g[g.length-1]:g[i+ +v];A.set(L?L.id:'all')},hard(){start(S.g.miss)},say,
  pick(v){const g=S.g,j=g.q[0];if(g.pick)return;g.pick=v;
    if(v==j){if(!g.miss.includes(j))S.known[j]=1}else{delete S.known[j];if(!g.miss.includes(j))g.miss.push(j)}
    save();draw();if(v==j)timer=setTimeout(nextQ,800)},
  next:nextQ,
  deal(){clearTimeout(timer);deal(pool());draw()},
  tile(v){const g=S.g,i=+v;
    if(g.bad){clearTimeout(timer);g.sel=[];g.bad=false}
    if(g.sel[0]===i){if(S.open)g.sel=[];return pairs()}
    g.sel.push(i);
    if(g.sel.length==2){g.moves++;const [a,b]=g.sel.map(x=>g.t[x][0]);
      if(a==b){g.done.push(a);g.sel=[]}
      else{g.bad=true;timer=setTimeout(()=>{g.sel=[];g.bad=false;if(S.g==g)pairs()},1300)}}
    pairs();const el=$('grid').children[i];if(!el.disabled)el.focus({preventScroll:true})},
  know(v){S.known[v]?delete S.known[v]:S.known[v]=1;save();draw()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
document.addEventListener('input',e=>{if(e.target.id=='find')list()});
$('lesson').addEventListener('change',e=>A.set(e.target.value));
for(const [id,k] of [['o-ua','ua'],['o-furi','furi'],['o-roma','roma'],['o-new','fresh'],['o-open','open'],['o-part','part']])
  $(id).addEventListener('change',e=>{S[k]=e.target.checked;save();if(k=='fresh'||k=='part'){S.g=null;start()}else{if(k=='ua'&&S.g)S.g.on=false;draw()}});
document.addEventListener('keydown',e=>{
  if(e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey||!S.g||!S.g.q||!S.g.q.length)return;
  if(S.mode=='cards'){
    if(e.key==' '&&!e.target.matches('button')){e.preventDefault();flip()}
    if(e.key=='ArrowRight')answer(true);if(e.key=='ArrowLeft')answer(false);
  }else if(S.mode=='quiz'&&/^[1-4]$/.test(e.key)&&!S.g.pick)A.pick(S.g.opt[e.key-1]);
});
$('blos').innerHTML=[[338,46,11],[362,65,9],[362,50,8],[388,42,11],[402,56,8]].map(([x,y,r])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cy="${-r*.6}" rx="${r*.44}" ry="${r*.58}" fill="#ffc4d3" stroke="#f3a3b8" stroke-width=".7" transform="rotate(${a})"/>`).join('')}<circle r="${r*.2}" fill="#d9799a"/></g>`).join('');

if('speechSynthesis' in window){
  const f=()=>{const v=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang));if(v&&!voice){voice=v;if(S.g)draw()}};
  f();speechSynthesis.addEventListener?.('voiceschanged',f);
}
const boot=d=>{
  try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  if(d&&d.g)Object.assign(S,d);
  if(!IDS[S.set])S.set=S.by=='t'?'t1':'u22';
  if(TOP[S.set]&&!G().includes(TOP[S.set]))S.by=S.by=='t'?'l':'t';
  if(S.g&&[...(S.g.q||[]),...(S.g.opt||[]),...(S.g.t||[]).map(t=>t[0])].some(j=>!W[j]))S.g=null;
  if(!S.g)return start();
  if(S.g.bad){S.g.bad=false;S.g.sel=[]}
  draw();if(S.mode=='quiz'&&S.g.pick&&S.g.pick==S.g.q[0])timer=setTimeout(nextQ,800);
};
boot();
}
