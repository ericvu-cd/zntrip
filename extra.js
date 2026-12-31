/* 地點介紹、在地小店、彩蛋、完成獎勵卡 */
(()=>{
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const INTRO=[
 '中港慈裕宮是主祀媽祖的廟宇，創建於 1685 年，1783 年重建，1985 年列為古蹟。每年端午節的「祭江洗港」是苗栗縣登錄的民俗無形文化資產。進廟參觀請放低音量，拍照前先留意現場告示。',
 '番社 30 號陳家古厝是三合院老屋，過去也曾是金銀紙加工廠。石柱、花磚、正廳彩繪與右護龍展示區都藏著線索。參觀時請尊重住戶與現場開放範圍，不觸摸展品。'];
const SHOPS=[
 [['中港炸粿','慈裕宮對面','炸肉嗲、炸粿老店'],['洪記中港肉圓','慈裕宮一帶','肉圓小吃'],['中港米苔目冰','守法街 45 號','手工米苔目，偏夏季供應']],
 [['HOUSE好事','番社 20 號','老屋咖啡輕食'],['蕃社烘焙小屋','番社 40-1 號','麵包烘焙'],['陳協和金紙行','番社 28 號','手工金銀紙老店'],['Housewood好事物工坊','番社一帶','手作工坊']]];
function info(){
 const game=document.getElementById('game'),mark=game?.querySelector('.landmark-preview');if(!mark||game.querySelector('.site-info'))return;
 const i=active,box=make('div','site-info');
 const about=make('details');about.append(make('summary','','📍 地點介紹'),make('p','',INTRO[i]));
 const shops=make('details');shops.append(make('summary','','🛍 在地小店'),make('p','shop-note','營業時間常有變動，出發前請先確認。'));
 for(const[name,addr,what]of SHOPS[i]){const a=make('a','shop');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('竹南 '+name);a.target='_blank';a.rel='noopener';a.append(make('b','',name),make('span','',what+'｜'+addr),make('em','','地圖 ›'));shops.append(a)}
 box.append(about,shops);mark.after(box)}
new MutationObserver(info).observe(document.getElementById('game'),{childList:true});info();

function popup(title,body){document.querySelector('.egg-pop')?.remove();const w=make('div','egg-pop'),c=make('div','egg-card'),x=make('button','','知道了');x.type='button';x.onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()};w.setAttribute('role','dialog');c.append(make('h3','',title),make('p','',body),x);w.append(c);document.body.append(w)}
const FACTS={station:['🚉 竹南車站','1902 年啟用時叫「中港驛」。鐵路的山線和海線，就在竹南分開。'],
 boat:[['⛵ 中港的小船','中港曾是船隻往來的港口聚落。抬頭看看，老街的故事都和水有關。'],['🌊 祭江洗港','每年端午節，中港慈裕宮會舉行「祭江洗港」，祈求河海清淨、地方平安。']]};
function egg(node,fact){if(!node)return;const NS='http://www.w3.org/2000/svg',dot=document.createElementNS(NS,'circle'),box=node.getBBox();
 for(const[k,v]of Object.entries({cx:box.x+box.width/2,cy:box.y+box.height/2,r:Math.max(box.width,box.height)/2+4,fill:'transparent'}))dot.setAttribute(k,v);
 node.append(dot);node.classList.add('egg');node.addEventListener('click',e=>{e.stopPropagation();popup(...fact)})}
egg(document.getElementById('stationBuilding'),FACTS.station);
[...document.querySelectorAll('.town-stage .traffic > g')].filter(g=>g.querySelector('path[stroke="#cfeaf6"]')).forEach((g,n)=>egg(g,FACTS.boat[n%2]));

const read=(k)=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
function progress(){const q=read('zhunan-temple-quiz'),count=(o,n)=>[...Array(n).keys()].filter(i=>o&&o[i]).length;
 return[count(q.basic,8)===8||count(q.advanced,10)===10,[...Array(7).keys()].every(i=>done['1-'+i])]}
const badge=make('button','award-btn');badge.type='button';document.querySelector('.world').append(badge);badge.addEventListener('pointerdown',e=>e.stopPropagation());
const SITES=[{name:'慈裕宮',file:'zhunan-stamp-ciyu.png',ink:'#b53a2a',line:'讀懂了中港的媽祖廟'},{name:'陳家古厝',file:'zhunan-stamp-chen.png',ink:'#17606f',line:'走進了番社 30 號老屋'}];
const art=(window.STAMP_ART||[]).map(src=>{const im=new Image();im.src=src;return im});
const today=()=>new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dates=()=>read('zhunan-stamps');
/* 一枚圓形紀念章 */
function seal(x,i,cx,cy,r){const s=SITES[i],k=r/420;x.save();x.translate(cx,cy);x.scale(k,k);
 x.fillStyle=s.ink;x.beginPath();for(let n=0;n<48;n++){const a=n*Math.PI/24;x.moveTo(Math.cos(a)*400+22,Math.sin(a)*400);x.arc(Math.cos(a)*400,Math.sin(a)*400,22,0,7)}x.fill();x.beginPath();x.arc(0,0,400,0,7);x.fill();
 x.fillStyle='#fdf8ec';x.beginPath();x.arc(0,0,378,0,7);x.fill();x.strokeStyle=s.ink;x.lineWidth=9;x.beginPath();x.arc(0,0,362,0,7);x.stroke();x.lineWidth=4;x.beginPath();x.arc(0,0,282,0,7);x.stroke();
 const arc=(text,top,size)=>{x.fillStyle=s.ink;x.font='bold '+size+'px sans-serif';x.textAlign='center';x.textBaseline='middle';const R=322,chars=[...text],w=chars.map(c=>x.measureText(c).width+9),total=w.reduce((a,b)=>a+b,0)/R;let a=top?-total/2:total/2;
  chars.forEach((c,n)=>{const step=w[n]/R;a+=(top?step:-step)/2;x.save();x.rotate(a);x.translate(0,top?-R:R);x.fillText(c,0,0);x.restore();a+=(top?step:-step)/2})};
 arc('ZHUNAN・竹南小鎮手札',true,48);arc('探索完成 '+(dates()[i]||today()),false,42);
 for(const d of[-1,1]){x.fillStyle=s.ink;x.font='bold 40px sans-serif';x.fillText('★',d*322,0)}
 const im=art[i];if(im?.complete&&im.naturalWidth){const w=i?500:420,h=w*im.naturalHeight/im.naturalWidth;x.drawImage(im,-w/2,45-h,w,h)}
 x.fillStyle=s.ink;x.beginPath();x.roundRect?x.roundRect(-190,70,380,100,20):x.rect(-190,70,380,100);x.fill();x.fillStyle='#fdf8ec';x.font='bold 68px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s.name,0,123);
 x.fillStyle=s.ink;x.font='bold 30px sans-serif';x.fillText(s.line,0,215);x.restore()}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function stampImage(i){const c=canvas(900,900);seal(c.getContext('2d'),i,450,450,425);return c}
function cardImage(){const c=canvas(900,1200),x=c.getContext('2d'),text=(t,y,size,color)=>{x.fillStyle=color;x.font='bold '+size+'px sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(t,450,y)};
 x.fillStyle='#124e5c';x.fillRect(0,0,900,1200);x.fillStyle='#f7f5ef';x.fillRect(36,36,828,1128);x.strokeStyle='#d4603a';x.lineWidth=7;x.strokeRect(60,60,780,1080);
 text('竹南小鎮手札',160,66,'#124e5c');text('雙場域探索完成紀念',222,34,'#173f49');
 x.save();x.translate(345,470);x.rotate(-.1);seal(x,0,0,0,215);x.restore();x.save();x.translate(560,830);x.rotate(.1);seal(x,1,0,0,215);x.restore();
 text('苗栗・竹南　兩枚章集滿',1110,34,'#516670');return c}
function show(title,c,file,text){document.querySelector('.egg-pop')?.remove();const w=make('div','egg-pop'),box=make('div','egg-card'),img=make('img'),share=make('button','award-share','分享'),save=make('a','award-save','儲存 PNG'),tip=make('p','shop-note','也可以長按圖片儲存。'),close=make('button','','關閉');
 w.setAttribute('role','dialog');img.src=c.toDataURL('image/png');img.alt=title;share.type=close.type='button';save.href=img.src;save.download=file;close.onclick=()=>w.remove();
 let blobFile=null;c.toBlob(b=>{blobFile=new File([b],file,{type:'image/png'})});
 share.onclick=async()=>{const data={files:[blobFile],title,text};if(blobFile&&navigator.canShare?.(data)){try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')tip.textContent='分享沒有成功，請改用儲存或長按圖片。'}}else tip.textContent='這個瀏覽器不支援直接分享，請儲存圖片再傳給朋友。'};
 box.append(make('h3','',title),img,share,save,tip,close);w.append(box);document.body.append(w)}
const openStamp=i=>show('獲得「'+SITES[i].name+'」紀念章',stampImage(i),SITES[i].file,'我完成了竹南'+SITES[i].name+'的探索！');
const openCard=()=>show('兩枚章集滿！',cardImage(),'zhunan-card.png','我完成了慈裕宮與陳家古厝的探索！');
function award(){const p=progress(),w=make('div','egg-pop'),box=make('div','egg-card'),close=make('button','','關閉');close.type='button';close.onclick=()=>w.remove();w.setAttribute('role','dialog');box.append(make('h3','','我的紀念章'));
 const row=make('div','stamp-row');SITES.forEach((s,i)=>{const b=make('button','stamp-slot');b.type='button';if(p[i]){const img=make('img');img.src=stampImage(i).toDataURL();img.alt=s.name+'紀念章';b.append(img,make('span','','查看・儲存'));b.onclick=()=>openStamp(i)}else{b.disabled=true;b.append(make('i','','?'),make('span','',s.name+'未完成'))}row.append(b)});box.append(row);
 if(p[0]&&p[1]){const b=make('button','award-share','查看雙章紀念卡');b.type='button';b.onclick=openCard;box.append(b)}else box.append(make('p','shop-note','慈裕宮：完成基本題或進階題。陳家古厝：完成 7 關。'));
 box.append(close);w.append(box);document.body.append(w)}
badge.onclick=award;
function refresh(){const p=progress(),n=p.filter(Boolean).length,label='🏅 集章 '+n+'/2';if(badge.textContent!==label)badge.textContent=label;
 const got=dates();if(document.querySelector('.quiz-overlay:not([hidden])')||document.querySelector('.egg-pop'))return;
 const i=p.findIndex((ok,k)=>ok&&!got[k]);if(i<0)return;got[i]=today();localStorage.setItem('zhunan-stamps',JSON.stringify(got));openStamp(i)}
refresh();setInterval(refresh,1000);
document.getElementById('restart').addEventListener('click',()=>{if(!arrived[0]&&!arrived[1]&&!Object.keys(done).length){localStorage.removeItem('zhunan-temple-quiz');localStorage.removeItem('zhunan-stamps');localStorage.removeItem('zhunan-intro');location.reload()}});
})();
