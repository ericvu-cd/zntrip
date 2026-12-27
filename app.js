const SITE_GPS=[[24.682510,120.863860],[24.681535,120.863891]],ARRIVE_METERS=50;
function metersTo(c,[lat,lng]){const r=Math.PI/180,a=Math.sin((lat-c.latitude)*r/2)**2+Math.cos(lat*r)*Math.cos(c.latitude*r)*Math.sin((lng-c.longitude)*r/2)**2;return 12742000*Math.asin(Math.sqrt(a))}
"use strict";
const $=id=>document.getElementById(id);
const siteNames=["慈裕宮","陳家古厝"];
const stages={0:["基本題與進階題"],1:["門環密碼","眼花撩亂","石柱上的名人","好兄弟用的","百花齊放","祈求平安","就地取材"]};
const chenPrompts=[
 {title:"門環密碼",intro:"古人習慣用各種物件彰顯主人家的身份和地位，門環也是其中之一。門環是安裝在房屋大門上的拉手，同時可用來「叩門」。常常以金屬製成，裝飾在大門的左右，成對稱位置。底座周邊通常有圓形、六邊形、八角形等形狀。",question:"仔細觀察陳家古厝正廳大門，門環底座上裝飾著神秘「八卦」符號，此符號對照方位與卦序，可以解出三位數字的密碼。",hint:"依題圖左右門環標示的方位，對照下方八卦符號與卦序。",answer:"168",accepted:["168"],explanation:"依左右門環的方位對照卦序，三位數密碼是 168。",diagramImage:"chen-level-1-diagram.jpg"},
 {title:"眼花撩亂",intro:"花磚在台灣的興盛期，大約只有 15 至 20 年，當時台灣幾乎所有的花磚都是日本進口。現有的傳統建築中偶爾能看見花磚的蹤跡：有些放在屋頂做裝飾，有些鑲嵌在牆面上。在陳家古厝三合院的屋頂，就保有很多色彩繽紛的花磚。",question:"距今約 90 年前，「番社」發生過大地震，災情嚴重。陳新安爺爺一家在房屋倒塌後，選擇向此地原住民購買土地並重建房子。請從眼花撩亂的花磚密碼中，推論出陳新安爺爺是向哪個原住民族購買土地？",hint:"依題圖的 2、1、3、2、1、3 編號順序讀出六個英文字母。",answer:"TAOKAS",accepted:["TAOKAS"],explanation:"依六個花磚編號讀出 TAOKAS，指道卡斯族。",diagramImage:"chen-level-2-diagram.jpg"},
 {title:"石柱上的名人",intro:"你喜歡看故事嗎？其實以前的人很喜歡將歷史典故、名人故事等做成彩繪或雕刻裝飾在建築物上，特別是在廟裡的柱子、屋頂、牆面都有很多精彩的故事。請走到陳家古厝廣場中央，試著抬頭看看，有哪些特色的裝飾呢？",question:"在陳家古厝廣場，兩側有支撐屋頂的石柱，石柱最上端裝飾著彩繪花磚。請找出這兩幅彩繪花磚，比對下圖被顏色覆蓋的格子中，一共出現幾個人頭，並進行四則運算。",hint:"小 baby 要記得算喔！依圖中的四則運算計算。",answer:"4 個人頭",accepted:["2,2,1,1"],explanation:"依圖示計算：(2 × 2) + 1 − 1 = 4。",diagramImage:"chen-level-3-diagram.jpg"},
 {title:"好兄弟用的",intro:"人間流行的貨幣到了另一個世界變成什麼樣子呢？中港過去是製造金銀紙的大本營，不論是要送給住天上的、巷口守護神、住地下室的……這裡通通都有生產。陳家古厝過去也是金銀紙加工廠，右護龍展示區留下不少過去使用的工具，到展示區去開開眼界吧！",question:"農曆七月各界英雄好漢重返人間，風塵僕僕地回來當然要先梳洗一番。展示品中有一款模具是印製「更衣」給好兄弟使用的，長型紙錢上印有衣服、帽子、鞋子、梳子等梳洗用品。請找到這款模板，依下方密碼提示，拼出模板上的兩個英文單字。",hint:"依題圖模具圖案旁的英文字母對照，拼出兩個五字母單字。",answer:"GHOST MONEY",accepted:["GHOSTMONEY"],explanation:"依模具圖案的字母對照，答案是 GHOST MONEY。",diagramImage:"chen-level-4-diagram.jpg"},
 {title:"百花齊放",intro:"中華文化中在詩詞書畫中經常吟詠植物，以不同植物的型態來象徵吉祥寓意，像是牡丹象徵富貴、松柏長壽、蓮花君子……等。陳家古厝各廳室中，以正廳的彩繪最為精彩，請到正廳欣賞牆面上歷久彌新、蘊含吉祥寓意的手工彩繪。",question:"正廳彩繪分為三大部分：三堵牆面以及屋頂主樑。這些彩繪是在不同年份為慶祝老屋與家族的喜慶吉事而繪製；屋脊的大主樑則是 2015 年老屋重修時，請名師潘岳雄先生為古厝留下的紀念。請觀察正廳彩繪，從下列選項中圈出沒有出現在正廳的植物。",hint:"梅花、菊花、水仙、佛手柑、百合、菜頭。答案只有一個。",answer:"百合",accepted:["百合"],explanation:"正廳彩繪中沒有出現的植物是百合。",diagramImage:"chen-level-5-diagram.jpg"},
 {title:"祈求平安",intro:"老屋30號過去的家族事業與神鬼靈脫不了關係，因此留下部分與另一個世界溝通的工具。有三個信物暗示爺爺傳下來與神靈溝通的密碼，分別在三位長者的手上。祈求平安是三位守護家族的精神象徵，深紅色與金黃色相稱，展現藝術作品的光芒。",question:"請找到這三位長者，將三位長者手上的信物對照數字密碼加總起來。",hint:"鳳梨 3、壽桃 2、麒麟 1、元寶 5、蘋果 4、小孩 0。",answer:"7",accepted:["壽桃,元寶,小孩"],explanation:"三位長者手上的信物是壽桃、元寶和小孩，對照數字為 2、5、0；2 + 5 + 0 = 7。",diagramImage:"chen-level-6-diagram.png"},
 {title:"就地取材",intro:"爺爺說當初要蓋這房子很不容易，一邊籌錢一邊蓋屋，所以就地取材很重要。旁邊的樹林還有田裡就有可以蓋房子的材料，省錢又好用的建材一定要好好利用。",question:"找找看，正廳左側編竹夾泥牆的建築材料成本表，木框內的材料一共要花多少錢？",hint:"竹片一支 10 元，木板一片 30 元；麻繩和泥土不用錢。",answer:"130 元",accepted:["10,1"],explanation:"木框內包含竹片 10 支和木板 1 片：10 × 10 + 30 = 130 元。",diagramImage:"chen-level-7-diagram.png"}
];
let active=1,arrived=JSON.parse(localStorage.getItem("zhunan-two-arrived")||'{"0":false,"1":false}'),done=JSON.parse(localStorage.getItem("zhunan-two-done")||"{}"),handbook=JSON.parse(localStorage.getItem("zhunan-two-handbook")||"{}");
let mapScale=1,mapX=0,mapY=0,dragState=null,lastPhoneView="map",playerPosition={x:214,y:262},playerSite=null,playerMoveToken=0;
function saveHandbook(){localStorage.setItem("zhunan-two-handbook",JSON.stringify(handbook))}
function escapeHTML(value){return String(value||'').replace(/[&<>\"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]))}
function renderHandbook(){const cards=siteNames.map((name,i)=>{const record=handbook[i],clues=record&&record.clues?Object.entries(record.clues):[];return '<section class="handbook-entry"><strong>'+name+'</strong><p>'+(record?record.text:'尚未到訪。到達地點並開始探索後，這頁手札會留下紀錄。')+'</p><small>'+(record?'已收錄 · '+record.date:'未收錄')+'</small>'+(i===0?'<span class="handbook-game">慈裕宮拼圖：'+(done.temple?'已完成':'尚未完成')+'</span>':'')+(clues.length?'<div class="handbook-clues">'+clues.map(([key,c])=>'<article class="handbook-clue"><img src="'+c.image+'" alt="'+c.title+'插圖"><div><b>'+c.title+'</b><p>'+c.note+'</p></div><label class="reflection-field">我的心得<textarea maxlength="500" rows="3" data-reflection-site="'+i+'" data-reflection-clue="'+key+'" placeholder="記下你在現場看到的細節、感受或新發現">'+escapeHTML(c.playerNote||'')+'</textarea><small class="reflection-status">自動保存於本機</small></label></article>').join('')+'</div>':'<small>尚無線索紀錄</small>')+'</section>'}).join("");$("bag").innerHTML='<p class="muted">找到線索後，按任務頁的「收進到訪手札」保存插圖與觀察紀錄；也可以為每條線索寫下自己的心得。兩處手札彼此獨立。</p>'+cards;document.querySelectorAll('[data-reflection-site]').forEach(field=>field.addEventListener('input',()=>{const i=field.dataset.reflectionSite,k=field.dataset.reflectionClue;handbook[i].clues[k].playerNote=field.value;saveHandbook();field.nextElementSibling.textContent='已自動保存於本機'}))}
function recordVisit(i){if(!handbook[i])handbook[i]={date:new Intl.DateTimeFormat('zh-TW',{dateStyle:'medium'}).format(new Date()),text:i===0?'已抵達慈裕宮。可開始探索本站拼圖任務。':'已抵達陳家古厝。可開始探索本站七道觀察題。',clues:{}};renderHandbook();saveHandbook()}
const clueNotes=["觀察正廳大門左右門環底座的八卦圖樣，依題圖線索解讀。","留意三合院屋頂與牆面花磚，從圖樣尋找重建故事的線索。","抬頭觀察廣場兩側石柱頂端的彩繪花磚，依題目數出圖中人頭。","到右護龍展示區尋找金銀紙印模，依圖中密碼提示拼字。","欣賞正廳手工彩繪，仔細辨認題目中的植物選項。","找到三位長者，辨認手上的信物，依數字密碼加總。","觀察正廳左側的編竹夾泥牆，數出木框內的竹片與木板。"];
function recordClue(site,index,details={}){let record=handbook[site];if(!record){record={date:new Intl.DateTimeFormat('zh-TW',{dateStyle:'medium'}).format(new Date()),text:'已開始探索'+siteNames[site]+'。',clues:{}};handbook[site]=record}if(!record.clues)record.clues={};const item=site===0?null:chenPrompts[index],old=record.clues[index]||{};record.clues[index]={...old,title:details.title||(site===0?'慈裕宮屋脊拼圖':item.title),note:details.note||(site===0?'觀察慈裕宮中央主殿與左右廟殿的屋脊層次，拼回正面插畫。':clueNotes[index]),image:details.image||(site===0?'./assets/temple-new.png':'./assets/puzzles/'+item.diagramImage)};saveHandbook();renderHandbook()}
function phoneView(v){if(v!=="bag")lastPhoneView=v;document.body.classList.toggle("map-expanded",v==="map");document.body.classList.toggle("task-expanded",v==="task");document.body.classList.toggle("bag-open",v==="bag");["Map","Task","Bag"].forEach(x=>{const b=$("phone"+x);if(b)b.setAttribute("aria-pressed",String(x.toLowerCase()===v))})}
function normalizeQuestAnswer(value){return String(value??'').normalize('NFKC').toUpperCase().replace(/[\s　]/g,'')}
function renderStage(i,n){
  const item=chenPrompts[n],key=i+'-'+n,solved=Boolean(done[key]),completed=stages[i].filter((_,stage)=>done[i+'-'+stage]).length;
  window.renderChenStage({index:n,item,solved,completed,
    onBack:()=>{openSite(i);phoneView('task')},
    onCheck:value=>{const correct=item.accepted.some(answer=>normalizeQuestAnswer(answer)===normalizeQuestAnswer(value));if(correct){done[key]=true;localStorage.setItem('zhunan-two-done',JSON.stringify(done))}return correct},
    onCollect:()=>recordClue(i,n)
  });
}
let DEMO=false;try{DEMO=localStorage.getItem('zhunan-demo')==='1'}catch(e){}
function markArrived(i){arrived[i]=true;localStorage.setItem('zhunan-two-arrived',JSON.stringify(arrived));recordVisit(i)}
function checkSite(i){
  const say=t=>{const s=$('status');if(s&&active===i&&!arrived[i])s.textContent=t};
  if(!navigator.geolocation){say('這個瀏覽器不支援定位，請打開地圖導航前往。');return}
  navigator.geolocation.getCurrentPosition(p=>{const d=Math.round(metersTo(p.coords,SITE_GPS[i]));
    if(d<=ARRIVE_METERS&&p.coords.accuracy<=60){if(!arrived[i]){markArrived(i);if(active===i&&$('arrive')&&document.body.classList.contains('task-expanded'))openSite(i)}}
    else if(p.coords.accuracy>60)say('定位訊號偏弱，請到空曠處再試，或打開地圖導航前往。');
    else say('尚未到站（距離約 '+d+' 公尺），請打開地圖導航前往。')},
    ()=>say('尚未取得定位，請允許定位權限，或打開地圖導航前往。'),{enableHighAccuracy:true,timeout:15000,maximumAge:5000})}
function openSite(i){
  active=i;
  const name=siteNames[i],total=stages[i].length;
  const finished=i===1?stages[i].filter((_,n)=>done[i+'-'+n]).length:0;
  const tasks=stages[i].map((label,n)=>'<button data-stage="'+n+'"><span class="tag">'+(done[i+'-'+n]?'已完成':'現場觀察')+'</span><strong>'+label+'</strong><span>查看題目與線索</span></button>').join('');
  const intro=i===0?'選擇基本題或進階題，從慈裕宮的建築線索開始探索。':'走近古厝，從門環、花磚和建築細節中挑選一關觀察。';
  const mission=i===0?'<div class="mission-list"><p class="mission-placeholder">基本題 8 關 · 進階題 10 關</p></div>':'<section class="mission-group"><button class="mission-group-toggle" id="missionGroupToggle" type="button" aria-expanded="false" aria-controls="chenMissionList"><span class="mission-group-icon">觀察</span><span class="mission-group-copy"><strong>現場觀察</strong><small>陳家古厝 · 7 道題目</small></span><span class="mission-group-count">'+finished+' / '+total+'</span><span class="mission-group-arrow" aria-hidden="true">⌄</span></button><div class="mission-progress"><span style="width:'+(finished/total*100)+'%"></span></div><div class="mission-list" id="chenMissionList" hidden>'+tasks+'</div></section>';
  const landmark=i===0?'<figure class="landmark-preview"><img src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Zhonggang_Cihyu_Temple_20150117.jpg" alt="慈裕宮正面外觀"><figcaption>慈裕宮</figcaption></figure>':'<figure class="landmark-preview"><img src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit%2Cfl_lossy%2Ch_9000%2Cw_1920%2Cf_auto%2Cq_auto/15980666/988961_397845.jpeg" alt="陳家古厝外觀"><figcaption>陳家古厝</figcaption></figure>';
  $('game').innerHTML='<div class="tag">獨立場域 · 竹南小鎮手札</div><h1>'+name+'</h1><p class="site-intro">'+intro+'</p>'+landmark+'<section class="site-start"><div class="site-address"><span class="quest-label">地點</span><p>'+(i===0?'苗栗縣竹南鎮中美里民生路7號':'苗栗縣竹南鎮中港里番社30號')+'</p></div><div class="location-actions"><button class="primary" id="arrive">'+(arrived[i]?'已抵達 · 開始探索':'開啟導航前往')+'</button>'+(DEMO&&!arrived[i]?'<button id="demoArrive">試玩：模擬到站</button>':'')+'</div><p id="status" class="location-message">'+(arrived[i]?'選擇玩法開始探索。':'GPS 定位中…')+'</p></section><h2 class="section-title">玩法與關卡</h2>'+mission+'<p class="site-independent">此地點的探索進度獨立保存。</p>';
  $('arrive').onclick=()=>{if(arrived[i]){document.querySelector('.section-title').scrollIntoView({behavior:'smooth'});return}window.open('https://www.google.com/maps/dir/?api=1&destination='+SITE_GPS[i].join('%2C'),'_blank','noopener');checkSite(i)};
  if($('demoArrive'))$('demoArrive').onclick=()=>{markArrived(i);openSite(i)};
  if($('missionGroupToggle'))$('missionGroupToggle').onclick=()=>{const list=$('chenMissionList'),expanded=$('missionGroupToggle').getAttribute('aria-expanded')==='true';list.hidden=expanded;$('missionGroupToggle').setAttribute('aria-expanded',String(!expanded));$('missionGroupToggle').querySelector('.mission-group-arrow').textContent=expanded?'⌄':'⌃'};
  setTimeout(()=>{if(!arrived[i]&&document.body.classList.contains('task-expanded'))checkSite(i)},0);
  document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{if(!arrived[i]){toast('尚未到站，請開啟導航前往');return}renderStage(i,Number(b.dataset.stage))});
  phoneView('task')
}
function svgMapPointFromScreen(x,y){const svg=document.querySelector('.town-stage svg'),p=svg.createSVGPoint();p.x=x;p.y=y;const ctm=svg.getScreenCTM();return ctm?p.matrixTransform(ctm.inverse()):{x:playerPosition.x,y:playerPosition.y}}
const SITE_POINTS=[{x:88,y:461},{x:278,y:564}],TOP_JUNCTION={x:354,y:364},LOW_JUNCTION={x:120,y:499},onMainRoad=p=>({x:p.x,y:Math.round(430+.577*p.x)});
function destinationForSite(i){return SITE_POINTS[i]}
function routeToSite(i,target){const start={x:playerPosition.x,y:playerPosition.y};return playerSite===0||playerSite===1?[start,onMainRoad(start),onMainRoad(target),target]:[start,{x:214,y:283},TOP_JUNCTION,LOW_JUNCTION,onMainRoad(target),target]}
function animatePlayer(points,finished){const avatar=document.getElementById('playerAvatar'),trail=document.getElementById('playerTrail'),token=++playerMoveToken;let length=0;for(let i=1;i<points.length;i++)length+=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);const d=points.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ');trail.setAttribute('d',d);const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.min(1800,Math.max(650,length*1.2))/0.7;let start=0;function frame(now){if(token!==playerMoveToken)return;if(!start)start=now;const t=duration?Math.min(1,(now-start)/duration):1,travel=length*t;let remaining=travel,pos=points[0];for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],segment=Math.hypot(b.x-a.x,b.y-a.y);if(remaining<=segment||i===points.length-1){const f=segment?Math.min(1,remaining/segment):1;pos={x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f};break}remaining-=segment}playerPosition=pos;avatar.setAttribute('transform','translate('+pos.x.toFixed(1)+' '+pos.y.toFixed(1)+')');if(t<1)requestAnimationFrame(frame);else{playerPosition={x:points.at(-1).x,y:points.at(-1).y};trail.setAttribute('d','');finished()}}requestAnimationFrame(frame)}
function navigateToSite(i){active=i;phoneView('map');if(playerSite===i){openSite(i);phoneView('task');return}const target=destinationForSite(i),points=routeToSite(i,target);animatePlayer(points,()=>{playerSite=i;openSite(i);phoneView('task')})}
function toast(t){$("phoneToast").textContent=t;$("phoneToast").classList.add("show");setTimeout(()=>$("phoneToast").classList.remove("show"),2400)}
function updateMapTransform(){const stage=document.querySelector(".town-stage");if(!stage)return;const mx=stage.offsetWidth*(mapScale-1)/2,my=stage.offsetHeight*(mapScale-1)/2;mapX=Math.max(-mx,Math.min(mx,mapX));mapY=Math.max(-my,Math.min(my,mapY));stage.style.transform="translate("+mapX+"px,"+mapY+"px) scale("+mapScale+")"}
const stageEl=document.querySelector(".town-stage"),worldEl=document.querySelector(".world"),fingers=new Map();
function zoomAt(factor,x,y){const r=stageEl.getBoundingClientRect(),next=Math.max(1,Math.min(2.6,mapScale*factor)),k=next/mapScale;mapX+=(r.left+r.width/2-x)*(k-1);mapY+=(r.top+r.height/2-y)*(k-1);mapScale=next;updateMapTransform()}
worldEl.addEventListener("pointerdown",e=>{if(e.isPrimary)fingers.clear();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})});
worldEl.addEventListener("pointermove",e=>{const old=fingers.get(e.pointerId);if(!old)return;const now={x:e.clientX,y:e.clientY};if(fingers.size===1){mapX+=now.x-old.x;mapY+=now.y-old.y;fingers.set(e.pointerId,now);updateMapTransform();return}const other=[...fingers].find(([id])=>id!==e.pointerId)[1],before=Math.hypot(old.x-other.x,old.y-other.y),after=Math.hypot(now.x-other.x,now.y-other.y);fingers.set(e.pointerId,now);mapX+=(now.x-old.x)/2;mapY+=(now.y-old.y)/2;if(before)zoomAt(after/before,(now.x+other.x)/2,(now.y+other.y)/2)});
for(const eventName of ["pointerup","pointercancel"])window.addEventListener(eventName,e=>fingers.delete(e.pointerId));
worldEl.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.deltaY<0?1.12:.89,e.clientX,e.clientY)},{passive:false});
document.querySelectorAll("[data-island]").forEach(b=>{b.onclick=()=>navigateToSite(Number(b.dataset.island))});$("stationPin").onclick=()=>{phoneView("map");toast("竹南火車站只作地圖起點，不需報到")};$("phoneMap").onclick=()=>phoneView("map");$("phoneTask").onclick=()=>navigateToSite(active);$("drawerCollapse").onclick=()=>phoneView("map");const closeBag=()=>phoneView(lastPhoneView);$("closeBag").onclick=closeBag;$("bagShade").onclick=closeBag;$("phoneBag").onclick=()=>{if(document.body.classList.contains("bag-open")){phoneView(lastPhoneView)}else{renderHandbook();phoneView("bag")}};$("restart").onclick=()=>{if(confirm("清除本機試玩進度？")){done={};arrived={0:false,1:false};handbook={};playerPosition={x:214,y:262};playerSite=null;document.getElementById("playerAvatar").setAttribute("transform","translate(214 262)");document.getElementById("playerTrail").setAttribute("d","");localStorage.removeItem("zhunan-two-done");localStorage.removeItem("zhunan-two-arrived");localStorage.removeItem("zhunan-two-handbook");renderHandbook();openSite(active)}};renderHandbook();openSite(1);phoneView("map");

if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelector(".town-stage svg").pauseAnimations();

function completeTemplePuzzle(){done.temple=true;localStorage.setItem('zhunan-two-done',JSON.stringify(done));const text='完成慈裕宮屋脊拼圖。這項紀錄只屬於慈裕宮。';if(handbook[0])handbook[0].text=text;else handbook[0]={date:new Intl.DateTimeFormat('zh-TW',{dateStyle:'medium'}).format(new Date()),text,clues:{}};saveHandbook();renderHandbook()}

/* 自動偵測到站 */
(()=>{
const world=document.querySelector('.world'),btn=document.createElement('button');btn.type='button';btn.className='geo-btn';btn.textContent='📍 開啟定位';world.append(btn);
let watch=null,inside=null;
const badge=(i,text)=>{const pin=document.querySelector('.town-stage .island-pin[data-island="'+i+'"]');if(!pin)return;let n=pin.querySelector('small');if(!n){n=document.createElement('small');pin.append(n)}n.textContent=text};
function arrive(i){
  if(!arrived[i])markArrived(i);
  document.querySelector('.town-stage .island-pin[data-island="'+i+'"]').click();
  toast('已到達'+(i===0?'慈裕宮':'陳家古厝')+'，任務開啟！');if(navigator.vibrate)navigator.vibrate(200)}
function update(p){
  const d=SITE_GPS.map(s=>Math.round(metersTo(p.coords,s))),near=d[0]<=d[1]?0:1;
  d.forEach((m,i)=>badge(i,m<=ARRIVE_METERS?' 已到達':m<1000?' '+m+'m':' '+(m/1000).toFixed(1)+'km'));
  btn.textContent=p.coords.accuracy>60?'📍 訊號偏弱':'📍 定位中';
  if(inside!==null&&d[inside]>ARRIVE_METERS+25)inside=null;
  const quiz=document.querySelector('.quiz-overlay');
  if(d[near]<=ARRIVE_METERS&&p.coords.accuracy<=60&&inside!==near&&(!quiz||quiz.hidden)){inside=near;arrive(near)}}
function stop(text){if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;inside=null;btn.textContent=text;try{localStorage.removeItem('zhunan-geo')}catch(e){}}
function start(){
  if(!navigator.geolocation){stop('📍 不支援定位');return}
  btn.textContent='📍 定位中…';try{localStorage.setItem('zhunan-geo','1')}catch(e){}
  watch=navigator.geolocation.watchPosition(update,e=>{if(e.code===1)stop('📍 定位未允許');else btn.textContent='📍 搜尋訊號中'},{enableHighAccuracy:true,maximumAge:5000,timeout:20000})}
btn.addEventListener('pointerdown',e=>e.stopPropagation());
btn.onclick=()=>{if(watch===null)start();else{stop('📍 開啟定位');document.querySelectorAll('.island-pin small').forEach(n=>n.remove())}};
let on=false;try{on=localStorage.getItem('zhunan-geo')==='1'}catch(e){}if(on)start();
})();

/* 測試模式：2 秒內連點標題 5 下開關 */
(()=>{const head=document.querySelector('header');if(!head)return;let taps=[];
document.body.classList.toggle('demo-on',DEMO);
head.addEventListener('click',e=>{if(e.target.closest('button'))return;const now=Date.now();taps=taps.filter(t=>now-t<2000).concat(now);if(taps.length<5)return;taps=[];
DEMO=!DEMO;try{localStorage.setItem('zhunan-demo',DEMO?'1':'0')}catch(err){}document.body.classList.toggle('demo-on',DEMO);toast(DEMO?'測試模式已開啟，可模擬到站':'測試模式已關閉')})})();

/* 主角所在的場域標籤改成金色 */
(()=>{const avatar=document.getElementById('playerAvatar');if(!avatar)return;
const spots=[['.island-pin[data-island="0"]',88,461],['.island-pin[data-island="1"]',278,564],['#stationPin',214,262]];
const mark=()=>{const m=(avatar.getAttribute('transform')||'').match(/translate\(([\d.-]+)[ ,]+([\d.-]+)/);if(!m)return;for(const[sel,x,y]of spots)document.querySelector('.town-stage '+sel)?.classList.toggle('here',Math.hypot(m[1]-x,m[2]-y)<8)};
new MutationObserver(mark).observe(avatar,{attributes:true,attributeFilter:['transform']});mark()})();
