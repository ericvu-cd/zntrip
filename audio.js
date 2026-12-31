/* 背景音樂與音效 */
(()=>{
const KEY='zhunan-sound';let on=true;try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
const tracks={map:new Audio('./assets/audio/bgm-map.mp3'),quiz:new Audio('./assets/audio/bgm-quiz.mp3')};
for(const t of Object.values(tracks)){t.loop=true;t.preload='none'}
let ctx=null,started=false;
const quizOpen=()=>!!document.querySelector('.quiz-overlay:not([hidden])');
function music(){const want=on&&started&&!document.hidden?(quizOpen()?'quiz':'map'):null;
 for(const[name,t]of Object.entries(tracks)){if(name===want){if(t.paused)t.play().catch(()=>{})}else if(!t.paused)t.pause()}}
/* 音效：[頻率, 開始秒, 長度, 音量, 波形, 滑到的頻率] */
const SFX={tap:[[620,0,.05,.12,'triangle',420]],correct:[[784,0,.16,.22,'sine'],[1175,.11,.35,.2,'sine']],wrong:[[220,0,.14,.22,'triangle',160],[175,.13,.2,.2,'triangle',130]],
 arrive:[[523,0,.9,.2,'sine'],[1046,0,.6,.1,'sine'],[784,.18,.8,.14,'sine']],stamp:[[120,0,.18,.45,'sine',55],[1318,.22,.4,.14,'sine']],
 fanfare:[[523,0,.18,.18,'square'],[659,.16,.18,.18,'square'],[784,.32,.18,.18,'square'],[1046,.48,.7,.2,'square']],
 wipe:[[520,0,.22,.1,'sine',1400]],swap:[[900,0,.04,.14,'triangle'],[1200,.07,.05,.14,'triangle']],boat:[[330,0,.3,.2,'sine',180],[1500,.35,.25,.08,'sine',1100],[1500,.65,.3,.08,'sine',1000]],train:[[466,0,.35,.14,'sawtooth'],[370,0,.35,.14,'sawtooth'],[466,.45,.55,.14,'sawtooth'],[370,.45,.55,.14,'sawtooth']]};
const last={};
function sfx(name){window.lastSfx=name;if(!on||!ctx)return;const now=performance.now();if(now-(last[name]||0)<120)return;last[name]=now;
 for(const[f,at,len,vol,type,to]of SFX[name]){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len+.02)}}
function start(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(C)ctx=new C()}ctx?.resume?.();started=true;music()}
for(const type of['pointerup','keydown','click'])document.addEventListener(type,start,true);

const btn=document.createElement('button');btn.type='button';btn.className='sound-btn';document.body.append(btn);
const paint=()=>{btn.textContent=on?'🔊':'🔇';btn.setAttribute('aria-label',on?'關閉聲音':'開啟聲音')};paint();
btn.onclick=()=>{on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}paint();music();sfx('tap')};

document.addEventListener('click',e=>{const t=e.target.closest?.('button,summary,.egg');if(!t||t===btn)return;
 if(t.matches('.egg'))return sfx(t.id==='stationBuilding'?'train':'boat');
 sfx(t.closest('.puz')?'swap':'tap')},true);
const GOOD=/^(✓ )?(答對|拼圖完成|四題全部答對)|龍神醒來/,BAD=/再觀察|還不正確|再想想|不是這一個|再選一次|請先完成/;
const seen=new WeakMap();
function scan(){music();
 for(const n of document.querySelectorAll('.quiz-msg,.wake-ask')){const text=n.textContent;if(seen.get(n)===text)continue;seen.set(n,text);if(GOOD.test(text))sfx('correct');else if(BAD.test(text))sfx('wrong')}
 for(const n of document.querySelectorAll('.wake-tag,.egg-card,.wg-q.done')){if(seen.has(n))continue;seen.set(n,1);
  if(n.matches('.wake-tag'))sfx('wipe');else if(n.matches('.wg-q'))sfx('correct');else{const title=n.querySelector('h3')?.textContent||'';if(title.includes('集滿'))sfx('fanfare');else if(title.includes('獲得'))sfx('stamp')}}}
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan()})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','class']});
const arrive=window.markArrived;if(arrive)window.markArrived=i=>{const fresh=!arrived[i];arrive(i);if(fresh)sfx('arrive')};
document.addEventListener('visibilitychange',music);
})();
