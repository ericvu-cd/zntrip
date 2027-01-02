/* 統一關卡模板：一畫面、自動判定、點選與拖曳作答 */
(()=>{
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const btn=(c,x)=>{const b=el('button',c,x);b.type='button';return b};
const GOOD=/答對了！(?!換)|拼圖完成|四題全部|龍神醒來/,BAD=/再觀察|還不正確|再想想|不是這一個|再選一次|請先/;
let box,busy=false,shown=false,timer;
const check=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(busy)return;[...box.querySelectorAll('.quiz-actions button')].find(b=>/檢查|送出/.test(b.textContent))?.click()},350)};
function modal(cls,title,nodes){box.querySelector('.tp-modal')?.remove();const w=el('div','tp-modal '+cls),c=el('div','tp-card');c.append(el('h3','',title),...nodes);w.append(c);box.append(w);return w}
function info(title,source){const x=btn('tp-main','關閉'),body=el('div','tp-text');for(const n of source.children)if(n.tagName!=='SUMMARY')body.append(n.cloneNode(true));const w=modal('info',title,[body,x]);x.onclick=()=>w.remove()}
function success(){if(shown)return;shown=true;clearTimeout(timer);const collect=box.querySelector('.quiz-collect');if(collect&&!collect.disabled)collect.click();
 const why=box.querySelector('.chen-answer-explanation p')?.textContent||'',back=btn('tp-main','回清單'),stay=btn('','再看一下'),bits=el('div','tp-confetti');
 for(let i=0;i<24;i++){const s=el('i');s.style.cssText=`left:${i*4.2}%;animation-delay:${i%6*.08}s;background:${['#d4603a','#ffd07a','#1d8a4b','#3f94ab'][i%4]}`;bits.append(s)}
 const w=modal('good','答對了！',[el('div','tp-mark','✓'),el('p','tp-text',why),el('p','tp-note','已收進到訪手札'),back,stay]);w.append(bits);
 back.onclick=()=>box.querySelector('.quiz-head button').click();stay.onclick=()=>w.remove()}
function fail(){if(busy)return;busy=true;navigator.vibrate?.([80,60,80]);const w=modal('bad','再觀察看看',[el('div','tp-mark','✗')]);box.querySelector('fieldset')?.classList.add('tp-shake');
 setTimeout(()=>{w.remove();box.querySelector('fieldset')?.classList.remove('tp-shake');box.querySelectorAll('.tp-slot').forEach(s=>s.fill(''));busy=false},1200)}
/* 字卡作答：點卡片自動填下一格，也可拖到指定格 */
function cards(set,labels,values,done,ops=[]){const wrap=el('div','tp-cards'),slots=el('div','tp-slots'),bank=el('div','tp-bank'),list=[];let cur=null;
 const pick=s=>{cur=s;list.forEach(x=>x.classList.toggle('cur',x===s))};
 const place=(s,v)=>{if(busy||!s)return;s.fill(v);if(list.every(x=>x.dataset.v))done(list.map(x=>x.dataset.v));else pick(list.find(x=>!x.dataset.v))};
 labels.forEach((name,i)=>{const s=btn('tp-slot'),v=el('b','','？');s.append(el('span','',name),v);s.fill=t=>{s.dataset.v=t;v.textContent=t||'？';if(!t)pick(list[0])};s.onclick=()=>{s.fill('');pick(s)};list.push(s);if(ops[i-1])slots.append(el('em','',ops[i-1]));slots.append(s)});
 for(const v of values){const c=btn('tp-tile',v);let start=null,ghost=null;
  c.onpointerdown=e=>{start=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(!start)return;if(!ghost&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>8){ghost=el('div','tp-ghost',v);document.body.append(ghost)}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}};
  c.onpointerup=e=>{if(ghost){ghost.remove();place(document.elementFromPoint(e.clientX,e.clientY)?.closest('.tp-slot'),v)}else if(start)place(cur||list.find(x=>!x.dataset.v)||list[0],v);start=ghost=null};
  c.onpointercancel=()=>{ghost?.remove();start=ghost=null};c.onclick=e=>{if(!e.detail)place(cur||list[0],v)};bank.append(c)}
 pick(list[0]);wrap.append(slots,bank);set.append(wrap);return wrap}
/* 密碼轉輪 */
function wheels(set,count,done){const row=el('div','tp-wheels'),values=Array(count).fill(null);let t;
 for(let i=0;i<count;i++){const w=el('div','tp-wheel');w.setAttribute('aria-label',`第 ${i+1} 位數字`);for(const d of['–',0,1,2,3,4,5,6,7,8,9]){const b=btn('',String(d));b.onclick=()=>w.scrollTo({top:b.offsetTop-w.firstChild.offsetTop,behavior:'smooth'});w.append(b)}
  w.onscroll=()=>{clearTimeout(t);const n=Math.round(w.scrollTop/48)-1;values[i]=n<0?null:n;[...w.children].forEach((b,k)=>b.classList.toggle('on',k===n+1));t=setTimeout(()=>{if(!busy&&values.every(v=>v!==null))done(values)},1000)};row.append(w)}
 set.append(row,el('p','tp-note','上下滑動轉出密碼'))}
const typed=(input,v)=>{input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}))};
function adapt(){
 const sets=[...box.querySelectorAll('fieldset')];if(!sets.length)return;const set=sets[0],title=box.querySelector('.quiz-head strong')?.textContent||'',ask=box.querySelector('.quiz-ask')?.textContent||'';
 const pad=set.querySelector('.chen-keypad');
 if(pad){const fields=[...set.querySelectorAll('.chen-num-field')],key=d=>[...pad.children].find(k=>k.textContent===String(d)).click();
  const drive=vals=>{fields.forEach((f,i)=>{f.click();key('清除');for(const d of String(vals[i]))key(d)});check()};
  set.classList.add('tp-replaced');
  if(/密碼/.test(ask)&&fields.length===3)wheels(set,3,drive);
  else cards(set,fields.map(f=>f.querySelector('span').textContent.replace(/（.*?）/,'')),fields.length===2?[1,2,3,4,6,8,10,12]:[1,2,3,4,5,6],drive);return}
 const inputs=[...box.querySelectorAll('fieldset input')].filter(i=>i.type==='text'||!i.getAttribute('type')||i.inputMode==='numeric');
 if(!inputs.length)return;sets.forEach(s=>s.classList.add('tp-replaced'));const host=el('fieldset','quiz-answer-card tp-own');set.before(host);
 const fill=vals=>{vals.forEach((v,i)=>typed(inputs[i],v));check()};
 if(inputs.length===3)cards(host,['有翅膀','總人數','飛行秒速'],[4,6,8,10,24,32,48,56],fill,['×','＝']);
 else if(inputs.length===1)cards(host,['姓','名','名'],['海','陳','文','瀾','林','安','國','王'],v=>fill([v.join('')]));
 else if(/年號|皇帝/.test(ask))cards(host,['乾隆之後','日治時期'],['道光','嘉慶','昭和','大正','光緒','雍正'],fill);
 else cards(host,['一方','另一方'],['客家人','漳州人','道卡斯族','泉州人'],v=>fill([...v].sort((a,b)=>(b==='泉州人')-(a==='泉州人'))))}
function ready(){const o=box.querySelector('fieldset:not(.tp-replaced)');if(!o)return;
 const slots=[...box.querySelectorAll('.zy .slot,.chen-letter-slot,.chen-slot')];if(slots.length)return slots.every(s=>s.textContent.trim())&&check();
 const sons=[...box.querySelectorAll('.son em')];if(sons.length)return sons.every(s=>s.textContent!=='？')&&check();
 if(box.querySelector('.match'))return box.querySelectorAll('.match line').length===3&&check();
 if(box.querySelector('.swatches'))return box.querySelectorAll('.swatch[aria-pressed="true"]').length===4&&check();
 const groups=[...box.querySelectorAll('fieldset .pics')].filter(g=>g.querySelector('[aria-pressed]'));if(groups.length)return groups.every(g=>g.querySelectorAll('[aria-pressed="true"]').length===(/兩張/.test(g.closest('fieldset').textContent)?2:1))&&check();
 if(box.querySelector('.chen-choice[aria-pressed="true"]'))return check();
 const tokens=box.querySelectorAll('.chen-token');if(tokens.length)return box.querySelectorAll('.chen-token[aria-pressed="true"],.chen-token.selected,.chen-token.is-selected').length===3&&check()}
function build(head){head.dataset.tp=1;shown=false;busy=false;const tools=el('div','tp-tools');
 const add=(icon,label,node)=>{if(!node)return;const b=btn('tp-tool',icon);b.setAttribute('aria-label',label);b.onclick=()=>info(label,node);tools.append(b)};
 const [hint]=[...box.querySelectorAll('.chen-hint:not(.chen-story)')];add('📖','爺爺的故事',box.querySelector('.chen-story'));add('💡','提示',hint);head.append(tools);
 const big=box.querySelector('fieldset :is(.wake-list,.match,.son,.wg-board,.puz,.spot)'),pic=box.querySelector(':scope>.quiz-pic,:scope>figure');box.classList.toggle('tp-big',!!big);
 if(big&&pic){const b=btn('tp-tool','🖼');b.setAttribute('aria-label','看題圖');b.onclick=()=>pic.querySelector('img').click();tools.append(b)}
 adapt()}
const seen=new WeakMap();
function scan(){box=document.querySelector('.quiz-overlay:not([hidden])');if(!box)return;const inStage=!!box.querySelector('fieldset');box.classList.toggle('tp',inStage);if(!inStage)return;
 const head=box.querySelector('.quiz-head');if(head&&!head.dataset.tp)build(head);
 for(const m of box.querySelectorAll('.quiz-msg,.wake-ask')){const t=m.textContent;if(seen.get(m)===t)continue;seen.set(m,t);if(GOOD.test(t))success();else if(BAD.test(t))fail()}}
new MutationObserver(()=>queueMicrotask(scan)).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']});
document.addEventListener('click',e=>{if(box?.classList.contains('tp')&&e.target.closest('.quiz-overlay fieldset'))setTimeout(ready,60)},true);
document.addEventListener('change',e=>{if(box?.classList.contains('tp')&&e.target.type==='radio')check()});
})();
