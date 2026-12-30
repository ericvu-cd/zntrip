(()=>{
const IMG={};
const T=(label,...ok)=>({t:'text',label,ok}), S=(label,opts,ans)=>({t:'one',label,opts,ans}), M=(label,opts,need,extra=[])=>({t:'multi',label,opts,need,extra});
const PLACE='神桌底下,門神的衣服,屋頂上,石獅子的底座,香爐腳,內殿的樑上,門口的石雕'.split(',');
const SPOT=['門神的衣服上','媽祖神殿內的樑上','香爐腳'], GOD=['我教人民耕種、嚐百草','我是土地之神，田頭田尾都歸我管','我統帥五營，身手矯捷、武功高強'];
const SETS={
basic:{name:'基本題',sub:'龍神躲貓貓',pre:'bl',q:[
 [9,[{t:'puzzle',label:'點兩塊圖案交換位置'}]],
 [2,[{t:'draw',label:'擦開雲霧找部位'}]],
 [3,[{t:'spot',label:'直接點圖上的答案'}]],
 [4,[S('有幾隻龍？',['1隻','2隻','3隻','4隻','5隻','6隻'],'3隻')]],
 [5,[S('會飛的動物是？',['蝴蝶','喜鵲','蝙蝠','仙鶴','燕子','鳳凰'],'蝙蝠')]],
 [6,[S('上面的圖在哪裡？',SPOT,'香爐腳'),S('中間的圖在哪裡？',SPOT,'門神的衣服上'),S('下面的圖在哪裡？',SPOT,'媽祖神殿內的樑上')]],
 [7,[{t:'pics',label:'點選牠們在搶的東西'}]],
 [8,[{t:'zhuyin',label:'點空格，再點下面的注音'}]]]},
advanced:{name:'進階題',sub:'誰來代班？',pre:'bh',q:[
 [2,[S('找出原因（選項依圖下由左到右）',['母獅嘴裡有東西不能開口','傳統觀念認為女性不要開口多言較好','母獅害羞','雕刻師傅偷懶'],'傳統觀念認為女性不要開口多言較好')]],
 [3,[{t:'eq',label:'神獸飛行加速器'}]],
 [4,[T('富紳的全名','陳安瀾')]],
 [5,[{t:'grid',label:'先選題目，再依序點字'}]],
 [6,[{t:'animal',label:'海線選民（選兩張圖）',opts:['魚','章魚','海星','烏龜'],need:['章魚','烏龜']},{t:'animal',label:'山線選民（選一張圖）',opts:['兔','蛇','象'],need:['象']}]],
 [7,[{t:'place',label:'先點龍子，再點牠藏身的地方'}]],
 [8,[T('吵架的一方（地名或族群）','泉州人','泉州','中港'),T('另一方','漳州人','漳州','後龍')]],
 [9,[{t:'colors',label:'點選用到的顏色'}]],
 [10,[T('第一個空白年號（乾隆之後）','嘉慶'),T('第二個空白年號（日治時期）','大正')]],
 [11,[{t:'match',label:'連連看：先點神明，再點政見'}]]]}};
const HINT={"basic": {"2": "龍神藏在雲霧裡！照口訣用手指擦開雲霧，把牠喚醒。", "3": "要進廟門可不簡單！海神娘娘找了超級威武的動物幫忙守門，是誰呢？", "4": "有龍躲在石雕裡！找一找，數一數有幾隻。", "5": "愛玩的龍找朋友比賽飛行，石雕上有四隻會飛的動物，牠們是什麼？", "6": "龍神很會躲貓貓！下面三張圖，各在廟裡的哪裡？", "7": "兩隻龍神玩到吵架了！牠們在搶中間的什麼東西？（到現場找找看）", "8": "龍神啊！媽祖娘娘在呼叫你。在慈裕宮哪裡有看到龍神呢？通通記下來！"}, "advanced": {"2": "廟門前的母石獅為什麼閉著嘴？從右上角的海神娘娘往下走爬梯子，遇到橫線一定要轉彎。", "3": "大門兩邊的石雕出自不同師父。算一算：有翅膀的動物 × 天官總人數 = 飛行秒速。", "4": "大正年間地方士紳募款修廟。讀一讀舊報紙，找出捐獻對聯與石牆的富紳全名。（點圖可放大）", "5": "地方知識小神通：從字格裡找出答案。", "6": "龍柱腳刻了海線和山線的生物。問號處是什麼？", "7": "龍子在廟裡躲貓貓。看說明和圖片，選出牠們藏身的地方。", "8": "後殿石碑記載著哪兩個族群（或地方）的人在吵架？（點圖可放大）", "9": "這不是打破碗，是傳統工藝「剪黏」。找到殿內的屋脊，作品用了哪些顏色的碗？", "10": "清朝多位皇帝在宮內石柱、匾額留名。依年份表填出兩個空白年號。", "11": "候選人發表政見，下面三段話各是哪位神明說的？"}};
Object.assign(HINT.advanced,{"2": "廟門前一對石獅子，怎麼母獅嘴巴緊閉呢？\n找出原因爬梯子上去找到海神娘娘（爬梯子遇到彎一定要轉）。", "3": "海神娘娘需要有翅膀的神獸先去幫忙探路！\n大門上的石雕因為請了兩位不同師父製作，呈現兩種不同的風格，請找出有翅膀的動物加上多位天官的神力就可以加速前進喔！", "6": "神龍提議要投票選代班人，龍柱上山海產也要加入投票。\n廟前的龍柱石雕很特別，尤其是柱腳用石頭雕刻了不同的山線與海線生物，請找出問號處的生物。", "7": "龍的九個兒子天天在媽祖身邊，也要加入選戰呀！\n龍子神出鬼沒，經常在廟裡躲貓貓，找找他們在哪裡，選出龍子藏身之處的英文代號。", "9": "啊，有人把打破的碗藏在屋頂上啊！來去報告媽祖！\n這不是打破碗喔，是一種傳統工藝叫「剪黏」。代班人要有藝術鑑賞能力好嗎？找到上圖殿內的屋脊，作品用了哪些顏色碗盤呢？", "10": "報告媽祖娘娘，有人怎麼在石柱上刻字呀！\n自清朝開始各朝代的君主都對媽祖敬畏三分，紛紛在宮內的石柱、匾額上留名，這些帝王適合當代班人嗎？\n想一想，下方年份表上空白處的年號是什麼。", "11": "這些都是代班候選人，聽聽他們的政見發表吧！\n連連看，下方政見發表是哪個神明提出的？"});
HINT.basic[9]='屋脊拼圖：把慈裕宮的 6 塊圖案交換位置，拼回完整的正面。';
const TITLES={basic:['屋脊拼圖','喚醒龍神','守門神獸','石雕裡的龍','會飛的動物','龍神藏在哪','龍神搶什麼','哪裡看到龍'],advanced:['廟前的石獅子','石雕上的神獸','石牆上的名人','地方小知識','龍柱腳的山海產','龍之九子躲貓貓','後殿古物石碑','屋頂上的破碗','石柱上的刻痕','候選人發表']};
HINT.advanced[5]='誰是地方知識小神通，勝出機會就大！在字格裡依序點字，拼出每一題的答案。';
const KEY='zhunan-temple-quiz';
let done={};try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
if(!done.order){if(done.basic)done.basic=Object.fromEntries(Object.entries(done.basic).map(([k,v])=>[(+k+1)%8,v]));done.order=2}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const norm=s=>s.replace(/[\s　]/g,'').replace(/臺/g,'台');
const box=el('div','quiz-overlay');box.hidden=true;document.body.append(box);['phoneMap','phoneTask','phoneBag','drawerCollapse'].forEach(id=>document.getElementById(id)?.addEventListener('click',()=>{box.hidden=true}));

const mark=(node,ok)=>{node.classList.add(ok?'right':'wrong');node.dataset.mark=ok?'✓ 答對':'✗ 再想想'};
const EXTRA={
 grid(wrap,win){const Q=[['竹南舊地名為？','中港'],['竹南歷史最悠久的媽祖廟是？','慈裕宮'],['廟前一對青斗石獅，題字年號為？','乾隆'],['媽祖廟前一座橋名為？','日出橋']];
  const list=el('div','wg-list'),board=el('div','wg-board'),tip=el('p','quiz-msg'),done_=new Set();let cur=0,path=[],busy=false;
  const rows=Q.map(([q],n)=>{const b=el('button','wg-q');b.type='button';b.append(el('span','',q),el('b'));b.onclick=()=>{if(done_.has(n)||busy)return;cur=n;path=[];draw()};list.append(b);return b});
  const cells=[...'地基橋中乾隆出港坤港日落慈裕宮廷'].map(ch=>{const b=el('button','',ch);b.type='button';b.onclick=()=>{if(busy||done_.size===Q.length||path.includes(b))return;path.push(b);const ans=Q[cur][1];
     if(path.length<ans.length){tip.textContent='';draw();return}
     if(path.map(c=>c.textContent).join('')===ans){done_.add(cur);path.forEach(c=>c.classList.add('found'));path=[];cur=Q.findIndex((_,n)=>!done_.has(n));
       if(cur<0){win();tip.textContent='四題全部答對，你是地方知識小神通！'}else tip.textContent='答對了！換下一題。';draw()}
     else{busy=true;draw();path.forEach(c=>c.classList.add('miss'));tip.textContent='再想想看，也要注意點字的順序。';setTimeout(()=>{path.forEach(c=>c.classList.remove('miss'));path=[];busy=false;draw()},900)}};board.append(b);return b});
  const draw=()=>{rows.forEach((r,n)=>{const ans=Q[n][1],text=done_.has(n)?ans:n===cur?path.map(c=>c.textContent).join(''):'';r.className='wg-q'+(done_.has(n)?' done':n===cur?' now':'');const out=r.lastChild;out.innerHTML='';for(let k=0;k<ans.length;k++)out.append(el('i','',text[k]||''))});
   cells.forEach(c=>c.classList.toggle('pick',path.includes(c)))};
  draw();wrap.append(list,board,tip);return()=>done_.size===Q.length},
 puzzle(wrap,win){const grid=el('div','puz'),tip=el('p','quiz-msg'),ref=el('button','','🔍 看參考圖'),art=IMG['temple.jpg']||'./assets/quiz/temple.jpg';ref.type='button';ref.onclick=()=>viewer(art,'慈裕宮完整圖');
  let tiles=[3,0,5,1,2,4],sel=-1,ok=false;
  const draw=()=>{grid.innerHTML='';tiles.forEach((t,pos)=>{const b=el('button',pos===sel?'sel':'');b.type='button';b.setAttribute('aria-label',`位置${pos+1}，圖塊${t+1}`);b.style.backgroundImage=`url("${art}")`;b.style.backgroundPosition=`${t%3*50}% ${Math.floor(t/3)*100}%`;
    b.onclick=()=>{if(ok)return;if(sel<0)sel=pos;else{[tiles[sel],tiles[pos]]=[tiles[pos],tiles[sel]];sel=-1}
     if(sel<0&&tiles.every((v,n)=>v===n)){ok=true;tip.textContent='拼圖完成！已記入到訪手札。';win();completeTemplePuzzle()}draw()};grid.append(b)})};
  draw();wrap.append(grid,ref,tip);return()=>ok},
 draw(wrap,win){const PARTS=[["鹿角",6,[[[27,23],[31,14],[33,6]],[[41,21],[50,15],[54,5]],[[47,16],[60,11]]]],["蝦目",5,[[[20,30],[22,30]],[[27,31],[29,32]]]],["狗鼻",5.5,[[[14,34],[21,34]]]],["牛嘴",6.5,[[[15,40],[28,39]],[[18,45],[24,43]]]],["獅鬃",7,[[[32,26],[46,27],[62,26]],[[36,35],[52,33],[63,38]],[[33,44],[42,42]],[[18,47],[28,50],[37,50]]]],["鯰鬚",4,[[[10,27],[13,33],[11,41],[17,44]],[[17,47],[22,54],[30,57]]]],["鷹爪",8,[[[17,61],[21,66],[24,71]],[[27,87],[33,87],[38,85],[32,92]],[[69,81],[76,82],[81,83]]]],["魚鱗",6,[[[40,15],[53,13],[65,17],[73,27],[76,40],[72,51],[64,58]],[[50,45],[41,52],[36,62],[38,72]],[[47,62],[58,60],[70,68],[72,76]]]],["蛇身",8,[[[40,16],[55,13],[68,18],[75,30],[76,44],[69,55],[57,64],[54,74],[62,80],[74,81]],[[53,43],[42,52],[36,63],[40,76],[48,84],[36,86],[25,80],[20,68]]]],["火焰",6,[[[55,6],[57,14]],[[68,9],[78,16],[83,28],[84,36],[90,44],[84,54],[76,61]],[[52,47],[47,57],[43,68],[44,78]],[[60,62],[66,68]]]]];
  const near=(px,py,[,r,lines])=>lines.some(l=>l.some(([ax,ay],i)=>{const[bx,by]=l[i+1]||l[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-ax-t*dx,py-ay-t*dy)<=r+1}));
  const ask=el('p','wake-ask'),pad=el('div','draw-wrap'),art=el('img'),c=el('canvas','draw-pad'),ring=el('i','wake-ring'),list=el('ol','wake-list');
  art.src=IMG['dragon-art.jpg']||'./assets/quiz/dragon-art.jpg';art.alt='藏在雲霧裡的龍神';c.width=c.height=600;c.setAttribute('aria-label','雲霧，用手指擦開');ring.hidden=true;pad.append(art,c,ring);
  for(const[name]of PARTS)list.append(el('li','',name));wrap.append(ask,pad,list);
  const x=c.getContext('2d');let n=0,on=false,armed=false,last=null,timer;
  const fog=()=>{x.globalCompositeOperation='source-over';x.clearRect(0,0,600,600);x.fillStyle='rgba(205,218,225,.76)';x.fillRect(0,0,600,600);
   for(let k=0;k<70;k++){x.fillStyle=k%2?'rgba(255,255,255,.1)':'rgba(176,196,206,.1)';x.beginPath();x.ellipse(k*137%600,k*223%600,60+k%5*12,28+k%3*8,0,0,7);x.fill()}};
  const show=()=>{clearTimeout(timer);ring.hidden=true;[...list.children].forEach((li,k)=>li.className=k<n?'found':k===n?'now':'');
   if(n>=PARTS.length){ask.textContent='龍神醒來了！十項化身口訣都找到了';c.classList.add('gone');win();const next=box.querySelector('.quiz-next');if(next)next.hidden=false;return}
   ask.innerHTML='';ask.append(`第 ${n+1} 項，擦開雲霧找出 `,el('b','',PARTS[n][0]));
   timer=setTimeout(()=>{const[px,py]=PARTS[n][2][0][0];ring.style.left=px+'%';ring.style.top=py+'%';ring.hidden=false},10000)};
  const rub=e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)*100/r.width,py=(e.clientY-r.top)*100/r.height;
   x.globalCompositeOperation='destination-out';x.lineWidth=100;x.lineCap='round';x.beginPath();x.moveTo(...(last||[px*6,py*6]));x.lineTo(px*6+.1,py*6);x.stroke();last=[px*6,py*6];
   const part=PARTS[n];if(armed&&part&&near(px,py,part)){armed=false;x.lineJoin='round';x.lineWidth=part[1]*12;for(const l of part[2]){x.beginPath();x.moveTo(l[0][0]*6,l[0][1]*6);for(const[a,b]of l)x.lineTo(a*6,b*6);x.stroke()}x.lineWidth=100;const tag=el('span','wake-tag',part[0]+' ✓');tag.style.left=Math.max(10,Math.min(90,px))+'%';tag.style.top=py+'%';pad.append(tag);setTimeout(()=>tag.remove(),1600);if(navigator.vibrate)navigator.vibrate(60);n++;show()}};
  c.onpointerdown=e=>{on=armed=true;last=null;c.setPointerCapture(e.pointerId);rub(e)};c.onpointermove=e=>{if(on)rub(e)};c.onpointerup=c.onpointercancel=()=>on=false;
  const redo=el('button','','重蓋雲霧');redo.type='button';redo.onclick=()=>{n=0;c.classList.remove('gone');fog();show();const next=box.querySelector('.quiz-next');if(next)next.hidden=true};
  fog();show();
  queueMicrotask(()=>{const row=box.querySelector('.quiz-actions'),next=row.lastElementChild;next.classList.add('quiz-next','quiz-go');next.hidden=true;row.prepend(redo)});
  return()=>true},
 spot(wrap,win,pic){const w=pic('bl-3','五個圖案'),stage=el('div','spot');stage.append(w.firstChild);stage.firstChild.onclick=null;const tip=el('p','quiz-msg');
  for(const[name,l,t,ly]of[['牛',18,14,29.5],['螃蟹',80,15,29.5],['蝴蝶',14,73,89.5],['石獅',81,73,89.5]]){const b=el('button','hot'),tag=el('button','hot-name',name);b.type=tag.type='button';b.setAttribute('aria-label',name);b.tabIndex=-1;b.style.left=tag.style.left=l+'%';b.style.top=t+'%';tag.style.top=ly+'%';
   b.onclick=tag.onclick=()=>{const ok=name==='石獅';stage.querySelectorAll('.right,.wrong').forEach(n=>n.classList.remove('right','wrong'));stage.querySelectorAll('.hot-name').forEach(n=>n.textContent=n.dataset.name);b.classList.add(ok?'right':'wrong');tag.classList.add(ok?'right':'wrong');tag.textContent=(ok?'✓ ':'✗ ')+name;tip.textContent=ok?'答對了！石獅幫忙守門。':'不是這一個，再找找看。';if(ok)win()};tag.dataset.name=name;stage.append(b,tag)}
  wrap.append(stage,tip);return()=>true},
 pics(wrap,win){const grid=el('div','pics ornaments'),tip=el('p','quiz-msg');
  for(const[name,key]of[['寶珠','pearl'],['寶塔','pagoda'],['葫蘆','gourd'],['香爐','censer']]){
   const b=el('button','pic-card'),im=el('img');b.type='button';b.setAttribute('aria-label',name);im.src=IMG['o-'+key+'.jpg']||'./assets/quiz/o-'+key+'.jpg';im.alt='';b.append(im,el('span','',name));
   b.onclick=()=>{const ok=name==='寶塔';grid.querySelectorAll('.wrong').forEach(n=>n.classList.remove('wrong'));mark(b,ok);tip.textContent=ok?'答對了！牠們在搶寶塔。':'看看上面屋頂的中間，再選一次。';if(ok)win()};grid.append(b)}
  wrap.append(grid,tip);return()=>true},
 zhuyin(wrap,win){const words=[[['ㄓ',['ㄨ'],'ˋ'],['ㄗ',[],'˙']],[['ㄨ',[],''],['ㄉ',['ㄧ','ㄥ'],'ˇ']],[['ㄑㄧ',['ㄤ'],'ˊ'],['',['ㄅ','ㄧ'],'ˋ']]];
  const slots=[];let cur=null;const pick=n=>{cur?.classList.remove('cur');cur=n;n?.classList.add('cur')};
  const table=el('div','zy-table');table.append(el('b','','我在'));words.forEach(word=>{const row=el('div','zy-word');for(const[given,blanks,tone]of word){const col=el('div','zy');if(given)col.append(el('span','',given));
    for(const want of blanks){const b=el('button','slot');b.type='button';b.setAttribute('aria-label','空格');b.dataset.want=want;b.onclick=()=>{b.textContent='';b.classList.remove('right','wrong');pick(b)};slots.push(b);col.append(b)}if(tone)col.append(el('i','',tone));row.append(col)}table.append(row)});table.append(el('b','','看到龍'));wrap.append(table);
  const bank=el('div','bank');for(const sym of ['ㄅ','ㄆ','ㄤ','ㄢ','ㄨ','ㄩ','ㄧ','ㄥ','ㄣ','ㄠ']){const b=el('button','',sym);b.type='button';b.onclick=()=>{const t=cur||slots.find(n=>!n.textContent);if(!t)return;t.textContent=sym;t.classList.remove('right','wrong');pick(slots.find(n=>!n.textContent)||null)};bank.append(b)}
  wrap.append(bank);pick(slots[0]);
  return()=>slots.map(n=>{const ok=n.textContent===n.dataset.want;n.classList.remove('cur','right','wrong');n.classList.add(ok?'right':'wrong');return ok}).every(Boolean)}};

const src=n=>IMG[n+'.jpg']||'./assets/quiz/'+n+'.jpg';
const btn=(cls,text)=>{const b=el('button',cls,text);b.type='button';return b};
const same=(a,b)=>a.length===b.length&&b.every(v=>a.includes(v));
const toggle=(b,single,group)=>{if(single)group.querySelectorAll('button').forEach(n=>n!==b&&n.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')};
const pressed=g=>[...g.querySelectorAll('[aria-pressed="true"]')].map(b=>b.getAttribute('aria-label'));
const ART={'魚':'<path d="M18 50q28-32 56 0q-28 32-56 0zM74 50l20-18v36z"/><circle cx="34" cy="45" r="3" fill="#111"/>','海星':'<path d="M50 8l11 29 31 2-24 20 8 31-26-17-26 17 8-31L8 39l31-2z"/>','兔':'<ellipse cx="38" cy="24" rx="8" ry="20"/><ellipse cx="62" cy="24" rx="8" ry="20"/><circle cx="50" cy="62" r="28"/><path d="M40 58v4M60 58v4M44 72q6 6 12 0"/>','蛇':'<path d="M14 82q30 12 38-6T40 56q-20-14 2-24t30 4" stroke-width="9"/><circle cx="76" cy="36" r="9"/>'};
const FILE={'章魚':'a-octopus','烏龜':'a-turtle','象':'a-elephant'};
Object.assign(EXTRA,{
 eq(wrap){const row=el('div','eq'),field=(name)=>{const l=el('label'),i=el('input');i.inputMode='numeric';i.setAttribute('aria-label',name);l.append(i,el('span','',name));return[l,i]};
  const[a,x]=field('有翅膀的動物'),[b,y]=field('總人數'),[c,z]=field('飛行秒速');row.append(a,el('b','','×'),b,el('b','','='),c);wrap.append(row);return()=>x.value.trim()==='8'&&y.value.trim()==='6'&&z.value.trim()==='48'},
 animal(wrap,win,pic,p){const g=el('div','pics');for(const name of p.opts){const b=btn('pic-card');b.setAttribute('aria-label',name);b.setAttribute('aria-pressed','false');
   if(FILE[name]){const im=el('img');im.src=src(FILE[name]);im.alt='';b.append(im)}else b.innerHTML=`<svg viewBox="0 0 100 100" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ART[name]}</svg>`;
   b.onclick=()=>toggle(b,p.need.length===1,g);g.append(b)}wrap.append(g);return()=>same(pressed(g),p.need)},
 colors(wrap){const g=el('div','swatches');for(const[name,hex]of[['深綠','#2f5a27'],['紅','#e00'],['黃','#ffd966'],['灰','#808080'],['淺綠','#a9d08e'],['白','#fff']]){const b=btn('swatch');b.style.background=hex;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed','false');b.onclick=()=>toggle(b,false,g);g.append(b)}wrap.append(g);return()=>same(pressed(g),['深綠','黃','淺綠','白'])},
 place(wrap){const places='神桌底下,門神的衣服,屋頂上,石獅子的底座,香爐腳,內殿的樑上,門口的石雕'.split(','),list=el('div'),bank=el('div','places');let cur;
  const cards=[['狻猊','形似獅子，喜靜不喜動，好坐，又喜歡煙火。','E'],['椒圖','形狀像螺蚌，好閉，最反感別人進入牠的巢穴，鋪首銜環為其形象。','B'],['鰲魚','龍頭魚身，習性好張望，是廟宇殿頂、堂塔樓閣等高處的龍。','F']].map(([name,text,ans],n)=>{
   const c=btn('son'),im=el('img'),info=el('span'),slot=el('em','','？');im.src=src('s-'+n);im.alt=name+'的照片';info.append(el('b','',name),el('small','',text),slot);c.append(im,info);const o={c,slot,ans,pick:''};c.onclick=()=>select(o);list.append(c);return o});
  const select=o=>{cur=o;cards.forEach(k=>k.c.classList.toggle('cur',k===o))};
  places.forEach((name,n)=>{const code='ABCDEFG'[n],b=btn('',code+' '+name);b.onclick=()=>{cur.pick=code;cur.slot.textContent=code+' '+name;cur.c.classList.remove('right','wrong');select(cards.find(k=>!k.pick)||cur)};bank.append(b)});
  wrap.append(list,bank);select(cards[0]);return()=>cards.map(k=>{const ok=k.pick===k.ans;k.c.classList.remove('right','wrong');k.c.classList.add(ok?'right':'wrong');return ok}).every(Boolean)},
 match(wrap){const area=el('div','match'),top=el('div','match-row'),low=el('div','match-row'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),link=new Map();let cur=null,state=null;
  const gods=['土地公','哪吒三太子','神農大帝'].map((name,n)=>{const b=btn('god'),im=el('img');im.src=src('god-'+n);im.alt='';b.append(im,el('span','',name));b.onclick=()=>{cur=n;gods.forEach((g,m)=>g.classList.toggle('cur',m===n))};top.append(b);return b});
  const says=['我教人民耕種、嚐百草，最適合當代班人！','我是土地之神，田頭田尾都歸我管，我才是最佳代班人！','我統帥五營，身手矯捷、武功高強，找我當代班人準沒錯！'].map((t,n)=>{const b=btn('say',t);b.onclick=()=>{if(cur===null)return;for(const[k,v]of link)if(v===n)link.delete(k);link.set(cur,n);state=null;gods[cur].classList.remove('cur');cur=null;draw()};low.append(b);return b});
  const RIGHT=[1,2,0];
  const draw=()=>{const r=area.getBoundingClientRect();svg.innerHTML='';for(const[g,t]of link){const a=gods[g].getBoundingClientRect(),b=says[t].getBoundingClientRect(),l=document.createElementNS(svg.namespaceURI,'line');
    for(const[k,v]of Object.entries({x1:a.left+a.width/2-r.left,y1:a.bottom-r.top,x2:b.left+b.width/2-r.left,y2:b.top-r.top,'stroke-width':5,stroke:state?(RIGHT[g]===t?'#1d8a4b':'#d63a2a'):'#173f49'}))l.setAttribute(k,v);svg.append(l)}};
  area.append(top,low,svg);wrap.append(area);return()=>{state=true;draw();return RIGHT.every((t,g)=>link.get(g)===t)}}});

function viewer(source,alt){
 const v=el('div','viewer'),im=el('img'),close=el('button','viewer-close','✕ 關閉'),tip=el('p','','雙指縮放・單指移動・點兩下放大或還原');
 close.type='button';im.src=source;im.alt=alt;im.draggable=false;v.setAttribute('role','dialog');v.setAttribute('aria-label',alt);v.append(im,close,tip);document.body.append(v);
 let s=1,x=0,y=0,last=0,moved=0;const f=new Map();
 const draw=()=>{const mx=Math.max(0,(im.offsetWidth*s-v.clientWidth)/2),my=Math.max(0,(im.offsetHeight*s-v.clientHeight)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));im.style.transform=`translate(${x}px,${y}px) scale(${s})`};
 const zoom=(k,px,py)=>{const n=Math.max(1,Math.min(5,s*k)),r=im.getBoundingClientRect();k=n/s;x+=(r.left+r.width/2-px)*(k-1);y+=(r.top+r.height/2-py)*(k-1);s=n;draw()};
 const shut=()=>{v.remove();removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')shut()};addEventListener('keydown',esc);close.onclick=shut;close.focus();
 im.onpointerdown=e=>{im.setPointerCapture(e.pointerId);if(!f.size)moved=0;f.set(e.pointerId,[e.clientX,e.clientY])};
 im.onpointermove=e=>{const o=f.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);
  if(f.size===1){x+=n[0]-o[0];y+=n[1]-o[1];f.set(e.pointerId,n);draw();return}
  const q=[...f].find(([id])=>id!==e.pointerId)[1],d=Math.hypot(o[0]-q[0],o[1]-q[1]);f.set(e.pointerId,n);if(d)zoom(Math.hypot(n[0]-q[0],n[1]-q[1])/d,(n[0]+q[0])/2,(n[1]+q[1])/2)};
 im.onpointerup=e=>{f.delete(e.pointerId);if(f.size||moved>10){last=0;return}const now=Date.now();if(now-last<320){zoom(s>1?1/s:2.5,e.clientX,e.clientY);last=0}else last=now};
 im.onpointercancel=e=>f.delete(e.pointerId);
 v.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:.87,e.clientX,e.clientY)}}
window.openQuizViewer=viewer;
window.renderChenStage=({index,item,solved:wasSolved,completed,onBack,onCheck,onCollect})=>{
 box.hidden=false;box.innerHTML='';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 let isSolved=wasSolved,doneCount=completed;
 const head=el('div','quiz-head'),back=el('button','','← 關卡清單');back.type='button';back.onclick=onBack;head.append(back,el('strong','','陳家古厝 · '+item.title));box.append(head);
 const meta=el('p','quiz-stage-meta');box.append(meta);
 const bar=el('div','quiz-bar'),fill=el('i');bar.append(fill);box.append(bar);
 const updateProgress=()=>{meta.textContent='現場觀察　·　關卡 '+(index+1)+' / 7　·　'+doneCount+' / 7 完成';fill.style.width=(doneCount/7*100)+'%'};updateProgress();
 const question=el('section','quiz-clue-card');question.classList.add('chen-question-card');question.append(el('span','quiz-clue-label','本關任務'),el('p','quiz-ask',item.question));box.append(question);
 const image=el('img','quiz-page chen-question-image');image.src='./assets/puzzles/'+item.diagramImage;image.alt='陳家古厝「'+item.title+'」題圖';image.onclick=()=>viewer(image.src,image.alt);const figure=el('figure','quiz-pic chen-question-figure');figure.append(image);box.append(figure);
 const story=el('details','chen-hint chen-story');story.append(el('summary','','📖 爺爺的故事'),...(item.grandpa?[el('p','story-grandpa',item.grandpa),el('b','','知識小補帖')]:[]),el('p','',item.intro));box.append(story);
 const hint=el('details','chen-hint'),summary=el('summary','','需要提示？點開查看');hint.append(summary,el('p','',item.hint));box.append(hint);
 const answerCard=el('fieldset','quiz-answer-card chen-interaction-card'),legend=el('legend','','動手解題');answerCard.append(legend);box.append(answerCard);
 // 數字作答：先點格子，再點數字鍵
 const fields=[];let current=null;const pad=el('div','chen-keypad');
 const select=f=>{current=f;f.fresh=true;fields.forEach(x=>x.button.classList.toggle('cur',x===f))};
 const put=digit=>{const f=current;if(!f)return;let value=digit;if(digit!==null&&f.max>9&&!f.fresh&&f.value){const joined=f.value*10+digit;if(joined<=f.max)value=joined}if(value!==null&&value>f.max)return;f.value=value;f.fresh=false;f.out.textContent=value===null?'？':String(value);f.onChange(value||0);
  answerCard.dispatchEvent(new Event('input',{bubbles:true}));if(value!==null&&f.max<=9){const next=fields[fields.indexOf(f)+1];if(next)select(next)}};
 for(const d of [1,2,3,4,5,6,7,8,9,null,0]){const key=el('button',d===null?'chen-key chen-key-clear':'chen-key',d===null?'清除':String(d));key.type='button';key.onclick=()=>put(d);pad.append(key)}
 const makeStepper=(label,max,onChange)=>{const button=el('button','chen-num-field'),out=el('strong','','？');button.type='button';button.setAttribute('aria-label',label);button.append(el('span','',label),out);const f={button,out,max,onChange,value:null,fresh:true};fields.push(f);button.onclick=()=>select(f);
  if(fields.length===1){select(f);queueMicrotask(()=>answerCard.append(pad))}return button};
 let readAnswer=()=>'';
 if(index===0){
  const digits=[0,0,0];const controls=el('div','chen-code-digits');digits.forEach((_,n)=>controls.append(makeStepper('第 '+(n+1)+' 位數字',9,value=>{digits[n]=value})));answerCard.append(el('p','chen-interaction-instruction','依門環方位與八卦卦序，輸入三位數密碼。'),controls);readAnswer=()=>digits.join('');
 }else if(index===1||index===3){
  const target=index===1?'TAOKAS':'GHOSTMONEY',bankLetters=index===1?'TAOKASREN':'GHOSTMONEY',chosen=[],slotWrap=el('div','chen-letter-slots'),bank=el('div','chen-letter-bank'),tip=el('p','chen-interaction-instruction',index===1?'按題圖編號順序點選六個字母。':'把模板上的字母排成兩個英文單字。');
  const paint=()=>{slotWrap.innerHTML='';for(let n=0;n<target.length;n++){const slot=el('button','chen-letter-slot',chosen[n]?.letter||'＿');slot.type='button';slot.setAttribute('aria-label','字母位置 '+(n+1));slot.onclick=()=>{if(chosen[n]){chosen.splice(n,1);paint()}};slotWrap.append(slot)}bank.innerHTML='';bankLetters.split('').forEach((letter,n)=>{const tile=el('button','chen-letter-tile',letter);tile.type='button';tile.dataset.letterId=letter+'-'+n;tile.onclick=()=>{if(chosen.length>=target.length)return;chosen.push({letter,letterId:letter+'-'+n});paint()};if(chosen.some(x=>x.letterId===letter+'-'+n))tile.disabled=true;bank.append(tile)})};paint();answerCard.append(tip,slotWrap,bank);readAnswer=()=>chosen.length===target.length?(index===1?chosen.map(x=>x.letter).join(''):chosen.slice(0,5).map(x=>x.letter).join('')+' '+chosen.slice(5).map(x=>x.letter).join('')):'';
 }else if(index===2){
  const counts=[0,0,0,0],formula=el('p','chen-running-total','0 × 0 + 0 − 0 = 0'),controls=el('div','chen-count-grid');['藍色格','黃色格','棕色格','綠色格'].forEach((label,n)=>controls.append(makeStepper(label,9,value=>{counts[n]=value;formula.textContent=counts[0]+' × '+counts[1]+' + '+counts[2]+' − '+counts[3]+' = '+(counts[0]*counts[1]+counts[2]-counts[3])})));answerCard.append(el('p','chen-interaction-instruction','依彩繪花磚數出四格人頭，再用下方計算器完成題圖算式。'),controls,formula);readAnswer=()=>counts.join(',');
 }else if(index===4){
  const options=['梅花','菊花','水仙','佛手柑','百合','菜頭'],choices=el('div','chen-choice-grid');let selected='';options.forEach(name=>{const b=el('button','chen-choice',name);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=()=>{selected=name;choices.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};choices.append(b)});answerCard.append(el('p','chen-interaction-instruction','點選一種沒有出現在正廳彩繪中的植物。'),choices);readAnswer=()=>selected;
 }else if(index===5){
  const tokens=[['鳳梨',3,'🍍'],['壽桃',2,'壽'],['麒麟',1,'麟'],['元寶',5,'元'],['蘋果',4,'🍎'],['小孩',0,'童']],selected=new Set(),choices=el('div','chen-token-grid'),total=el('p','chen-running-total','已選 0 / 3 · 合計 —');tokens.forEach(([name,value,icon])=>{const b=el('button','chen-token');b.type='button';b.setAttribute('aria-pressed','false');b.append(el('strong','chen-token-icon',icon),el('span','',name),el('small','',value+' 分'));b.onclick=()=>{if(selected.has(name))selected.delete(name);else if(selected.size<3)selected.add(name);b.setAttribute('aria-pressed',String(selected.has(name)));const sum=tokens.filter(t=>selected.has(t[0])).reduce((a,t)=>a+t[1],0);total.textContent='已選 '+selected.size+' / 3 · 合計 '+(selected.size===3?sum:'—')};choices.append(b)});answerCard.append(el('p','chen-interaction-instruction','選出三位長者手上的信物，配對分數並加總。'),choices,total);readAnswer=()=>selected.size===3?tokens.filter(t=>selected.has(t[0])).map(t=>t[0]).join(','):'';
 }else{
  let bamboo=0,wood=0;const total=el('p','chen-running-total','材料總價：0 元'),controls=el('div','chen-count-grid');controls.append(makeStepper('竹片（10 元／支）',30,value=>{bamboo=value;total.textContent='材料總價：'+(bamboo*10+wood*30)+' 元'}),makeStepper('木板（30 元／片）',10,value=>{wood=value;total.textContent='材料總價：'+(bamboo*10+wood*30)+' 元'}));answerCard.append(el('p','chen-interaction-instruction','依木框材料數量調整竹片和木板，再核對總價。麻繩、泥土不計費。'),controls,total);readAnswer=()=>bamboo+','+wood;
 }
 const keep=()=>{if(!handbook[1]?.clues?.[String(index)])onCollect()};if(isSolved)keep();
 const explanation=el('section','chen-answer-explanation');explanation.hidden=!isSolved;if(item.explanation){explanation.append(el('strong','','解題說明'),el('p','',item.explanation));box.append(explanation)}
 const msg=el('p','quiz-msg');msg.setAttribute('role','status');const check=el('button','quiz-go','檢查答案'),next=el('button','quiz-next',index===6?'回關卡清單':'下一關 →');next.type=check.type='button';
 const ready=()=>{next.disabled=!isSolved;next.classList.toggle('quiz-go',isSolved)};const feedback=(text,ok)=>{msg.textContent=text;msg.className='quiz-msg '+(ok?'good':'bad');ready()};
 check.onclick=()=>{const value=readAnswer();if(value===''){feedback('先完成上方互動，再檢查答案。',false);return}const ok=onCheck(value);if(ok){if(!isSolved)doneCount=Math.min(7,doneCount+1);isSolved=true;updateProgress();if(item.explanation)explanation.hidden=false;keep();feedback('答對了！已收進到訪手札。',true)}else feedback('答案還不正確，再觀察現場和題圖試試。',false)};
 next.onclick=()=>index===6?onBack():renderStage(1,index+1);const foot=el('div','quiz-foot'),actions=el('div','quiz-actions');actions.append(check,next);foot.append(msg,actions);box.append(foot);if(isSolved)feedback('本關已完成。',true);else ready();box.scrollTop=0;
};
function stageList(level){
 const set=SETS[level],solved=done[level]||(done[level]={}),n=set.q.filter((_,i)=>solved[i]).length;
 box.hidden=false;box.innerHTML='';box.onchange=box.oninput=box.onpointerup=null;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 const head=el('div','quiz-head'),back=el('button','','← 慈裕宮玩法');back.onclick=()=>{box.hidden=true;card()};head.append(back,el('strong','','慈裕宮 · '+set.name));
 const progress=el('div','quiz-level-progress');progress.append(el('span','',n+' / '+set.q.length+' 關完成'));
 const bar=el('div','quiz-bar'),fill=el('i');fill.style.width=(n/set.q.length*100)+'%';bar.append(fill);
 const items=el('div','stage-list');set.q.forEach((_,i)=>{const b=el('button',solved[i]?'stage done':'stage');b.type='button';b.append(el('b','',String(i+1)),el('span','',TITLES[level][i]),el('em','',solved[i]?'✓ 已完成':'開始'));b.onclick=()=>show(level,i);items.append(b)});
 box.append(head,progress,bar,el('p','quiz-list-note','關卡可任選；進度會分別保存。'),items);
 if(n===set.q.length&&level==='advanced')box.append(el('p','quiz-end-note','最後想一想：你會請誰替海神娘娘代班？為什麼？'));
 if(n){const again=el('button','quiz-reset','清除本難度進度');again.onclick=()=>{done[level]={};save();stageList(level)};box.append(again)}
 box.scrollTop=0
}
function show(level,i){
 const set=SETS[level],solved=done[level]||(done[level]={});box.hidden=false;box.innerHTML='';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
 const head=el('div','quiz-head'),back=el('button','','← 關卡清單');back.onclick=()=>stageList(level);head.append(back,el('strong','','慈裕宮 · '+set.name));box.append(head);
 if(i>=set.q.length)return stageList(level);
 const [page,parts]=set.q[i];
 box.append(el('p','quiz-stage-meta',set.sub+'　·　關卡 '+(i+1)+' / '+set.q.length+(solved[i]?'　·　已完成':'')));
 const bar=el('div','quiz-bar'),fill=el('i');fill.style.width=((i+1)/set.q.length*100)+'%';bar.append(fill);box.append(bar);
 const pic=(name,alt)=>{const im=el('img','quiz-page'),f=name+'.jpg';im.src=IMG[f]||'./assets/quiz/'+f;im.alt=alt;im.onclick=()=>viewer(im.src,alt);const w=el('div','quiz-pic');w.append(im);return w};
 const clue=el('section','quiz-clue-card');clue.append(el('span','quiz-clue-label','現場線索'),el('p','quiz-ask',HINT[level][page]));box.append(clue);
 if(!(level==='basic'&&[2,3,6,8,9].includes(page))&&!(level==='advanced'&&[5,7,11].includes(page))){const figure=pic(set.pre+'-'+page,'慈裕宮第 '+(i+1)+' 關題圖');figure.classList.add('quiz-clue-image');box.append(figure)}
 const clueKey=level+'-'+page,clueFile=set.pre+'-'+page+'.jpg',collect=el('button','quiz-collect',handbook[0]?.clues?.[clueKey]?'✓ 已收進到訪手札':'收進到訪手札');collect.type='button';collect.onclick=()=>{recordClue(0,clueKey,{title:'慈裕宮 · '+TITLES[level][i],note:HINT[level][page],image:IMG[clueFile]||'./assets/quiz/'+clueFile});collect.textContent='✓ 已收進到訪手札';toast('已收進到訪手札')};box.append(collect);
 const win=()=>{solved[i]=true;save()};
 const checks=parts.map((p,k)=>{const wrap=el('fieldset','quiz-answer-card');wrap.append(el('legend','',p.label));box.append(wrap);
  if(EXTRA[p.t])return EXTRA[p.t](wrap,win,pic,p);
  if(level==='basic'&&page===6)wrap.append(pic('bl-6'+'abc'[k],p.label));
  if(p.t==='text'){const input=el('input');input.setAttribute('aria-label',p.label);input.placeholder='輸入你的答案';wrap.append(input);return()=>p.ok.some(a=>norm(a)===norm(input.value))}
  if(p.t==='self'){const b=el('button','','我畫好了，看口訣');b.type='button';let ok=false;b.onclick=()=>{ok=true;b.textContent=p.ans};wrap.append(b);return()=>ok}
  const inputs=p.opts.map(o=>{const l=el('label'),c=el('input');c.type=p.t==='one'?'radio':'checkbox';c.name='q'+k;c.value=o;l.append(c,' '+o);wrap.append(l);return c});
  return()=>{const picked=inputs.filter(c=>c.checked).map(c=>c.value);return p.t==='one'?picked[0]===p.ans:p.need.every(v=>picked.includes(v))&&picked.every(v=>p.need.includes(v)||p.extra.includes(v))}});
 const msg=el('p','quiz-msg'),go=el('button','quiz-go','檢查答案'),next=el('button','quiz-next',i===set.q.length-1?'回關卡清單':'下一關 →');
 msg.setAttribute('role','status');
 go.onclick=()=>{const wrong=checks.map((f,k)=>f()?null:parts[k].label).filter(Boolean);if(!wrong.length){solved[i]=true;save();feedback(i===set.q.length-1?'答對了！':'答對了！可以繼續下一關。')}else feedback('再觀察看看：'+wrong.join('、'))};
 next.onclick=()=>i===set.q.length-1?stageList(level):show(level,i+1);
 if(['draw','spot','pics','puzzle','grid'].includes(parts[0].t))go.hidden=true;
 const foot=el('div','quiz-foot'),row=el('div','quiz-actions');row.append(go,next);foot.append(msg,row);box.append(foot);
 const ready=()=>{const ok=!!solved[i];next.disabled=!ok;next.classList.toggle('quiz-go',ok);go.classList.toggle('quiz-go',!ok)};
 const feedback=text=>{msg.textContent=text;msg.className='quiz-msg '+(solved[i]&&text.startsWith('答對')?'good':'bad');ready()};
 ready();box.onchange=box.oninput=()=>{msg.textContent='';msg.className='quiz-msg'};box.onpointerup=()=>setTimeout(ready,50);box.scrollTop=0
}
function card(){
 const list=document.querySelector('main .mission-list'),siteTitle=document.querySelector('#game h1')?.textContent.trim();
 document.querySelector('.quiz-card')?.remove();
 if(!list||siteTitle!=='慈裕宮')return;
 const c=el('section','quiz-card');
 c.append(el('div','tag','慈裕宮 · 玩法選擇'),el('h2','','選擇探索難度'),el('p','quiz-card-intro','兩種玩法各自保存進度，進入後可任選關卡。'));
 const locked=!arrived[0];
 for(const [id,set] of Object.entries(SETS)){
  const count=Object.keys(done[id]||{}).length,b=el('button','quiz-mode');b.type='button';b.disabled=locked;b.setAttribute('aria-label',set.name+'，'+set.q.length+' 關，已完成 '+count+' 關');
  b.append(el('span','quiz-mode-top',set.name+' · '+set.q.length+' 關'),el('strong','',set.sub),el('span','quiz-mode-progress',count+' / '+set.q.length+' 關完成'));
  const track=el('span','quiz-mode-track'),fill=el('i');fill.style.width=(count/set.q.length*100)+'%';track.append(fill);b.append(track);
  b.onclick=()=>stageList(id);c.append(b)
 }
 if(locked)c.append(el('p','quiz-locked-note','抵達慈裕宮後即可選擇玩法.'));
 list.hidden=true;list.before(c)
}let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{const list=document.querySelector('main .mission-list');if(list&&!document.querySelector('.quiz-card'))card();busy=false})}).observe(document.querySelector('main'),{childList:true,subtree:true});
})();
