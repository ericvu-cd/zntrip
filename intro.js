/* 開場介紹頁：第一次進入與重新開始後顯示，可按「？」再看 */
(()=>{
const KEY='zhunan-intro';
const make=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html)n.innerHTML=html;return n};
function open(){
 if(document.querySelector('.intro'))return;
 let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch(e){}
 const page=make('div','intro',`<div class="intro-body">
 <p class="intro-en">ZHUNAN</p><h1>竹南小鎮手札</h1>
 <div class="intro-art"><img src="./assets/temple-new.png" alt="中港慈裕宮插圖"><img src="./assets/chen-house.png" alt="陳家古厝插圖"></div>
 <p class="intro-story">中港的廟宇與老屋裡，藏著前人留下的祝福與秘密。帶著你的手札，到現場找線索吧！</p>
 <ol><li><b>出發到現場</b><span>開啟定位，走近地點就會解鎖任務。</span></li>
 <li><b>觀察與解謎</b><span>慈裕宮分基本題、進階題；陳家古厝有 7 關。</span></li>
 <li><b>集章留念</b><span>每完成一站得一枚紀念章，可儲存分享。</span></li></ol>
 <p class="intro-note">走路時請注意來車；參觀時放低音量、不觸摸展品。</p></div>
 <div class="intro-foot"><button type="button">${seen?'回到地圖':'開始探索'}</button></div>`);
 page.setAttribute('role','dialog');page.setAttribute('aria-label','遊戲介紹');
 page.querySelector('button').onclick=()=>{try{localStorage.setItem(KEY,'1')}catch(e){}page.remove()};
 document.body.append(page)}
const help=make('button','help-btn','？');help.type='button';help.setAttribute('aria-label','遊戲介紹');help.onclick=open;document.querySelector('.world').append(help);
help.addEventListener('pointerdown',e=>e.stopPropagation());
let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch(e){}if(!seen)open();
})();
