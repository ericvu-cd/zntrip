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
function cardImage(){const c=make('canvas');c.width=900;c.height=1200;const x=c.getContext('2d'),text=(t,y,size,color)=>{x.fillStyle=color;x.font='bold '+size+'px sans-serif';x.textAlign='center';x.fillText(t,450,y)};
 x.fillStyle='#124e5c';x.fillRect(0,0,900,1200);x.fillStyle='#f7f5ef';x.fillRect(40,40,820,1120);x.strokeStyle='#d4603a';x.lineWidth=8;x.strokeRect(70,70,760,1060);
 text('ZHUNAN',180,76,'#d4603a');text('竹南小鎮手札',270,68,'#124e5c');text('雙場域探索完成紀念',350,40,'#173f49');
 [['慈裕宮',260],['陳家古厝',640]].forEach(([name,cx],k)=>{x.save();x.translate(cx,620);x.rotate(k?.12:-.12);x.strokeStyle='#c4462f';x.lineWidth=12;x.beginPath();x.arc(0,0,165,0,7);x.stroke();x.lineWidth=4;x.beginPath();x.arc(0,0,145,0,7);x.stroke();x.fillStyle='#c4462f';x.textAlign='center';x.font='bold 58px sans-serif';x.fillText(name,0,4);x.font='bold 40px sans-serif';x.fillText('探索完成',0,70);x.restore()});
 text('你讀懂了中港的廟宇與老屋',900,42,'#173f49');text(new Intl.DateTimeFormat('zh-TW',{dateStyle:'long'}).format(new Date()),980,36,'#516670');text('苗栗・竹南',1060,32,'#516670');return c}
function award(){const[a,b]=progress(),w=make('div','egg-pop'),c=make('div','egg-card'),close=make('button','','關閉');close.type='button';close.onclick=()=>w.remove();w.setAttribute('role','dialog');
 if(!(a&&b)){c.append(make('h3','','集滿兩枚章，領取紀念卡'),make('p','',(a?'✅':'⬜')+' 慈裕宮：完成基本題或進階題'),make('p','',(b?'✅':'⬜')+' 陳家古厝：完成 7 關'),close)}
 else{const canvas=cardImage(),img=make('img'),share=make('button','award-share','分享紀念卡'),save=make('a','award-save','下載圖片');img.src=canvas.toDataURL('image/png');img.alt='竹南小鎮手札雙場域完成紀念卡';share.type='button';save.href=img.src;save.download='zhunan-card.png';
  let file=null;canvas.toBlob(blob=>{file=new File([blob],'zhunan-card.png',{type:'image/png'})});
  const tip=make('p','shop-note','也可以長按圖片儲存。');
  share.onclick=async()=>{const data={files:[file],title:'竹南小鎮手札',text:'我完成了慈裕宮與陳家古厝的探索！'};
   if(file&&navigator.canShare?.(data)){try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')tip.textContent='分享沒有成功，請改用下載或長按圖片儲存。'}}else tip.textContent='這個瀏覽器不支援直接分享，請下載或長按圖片，再傳給朋友。'};
  c.append(img,share,save,tip,close)}
 w.append(c);document.body.append(w)}
badge.onclick=award;
function refresh(){const p=progress(),n=p.filter(Boolean).length,label='🏅 '+(n===2?'領紀念卡':'集章 '+n+'/2');if(badge.textContent!==label)badge.textContent=label;
 if(n<2){localStorage.removeItem('zhunan-awarded');return}
 const quiz=document.querySelector('.quiz-overlay:not([hidden])');if(!localStorage.getItem('zhunan-awarded')&&!quiz){localStorage.setItem('zhunan-awarded','1');award()}}
refresh();setInterval(refresh,1000);
document.getElementById('restart').addEventListener('click',()=>{if(!arrived[0]&&!arrived[1]&&!Object.keys(done).length){localStorage.removeItem('zhunan-temple-quiz');localStorage.removeItem('zhunan-awarded');location.reload()}});
})();
