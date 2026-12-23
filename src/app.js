const mainTabs=Array.from(document.querySelectorAll('.main-tabs [role="tab"]'));
const sectionIds=['itinerary','details','tickets','preparation','ledger'];
function showMainTab(id,{scroll=false}={}){
 if(!sectionIds.includes(id))id='itinerary';
 mainTabs.forEach(tab=>{const active=tab.getAttribute('aria-controls')===id;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
 sectionIds.forEach(key=>{const section=document.getElementById(key);if(section){section.hidden=key!==id;section.setAttribute('role','tabpanel');section.setAttribute('aria-labelledby','nav-'+key);}});
 if(scroll)requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));
}
window.showMainTab=showMainTab;
mainTabs.forEach((tab,index)=>{tab.addEventListener('click',event=>{event.preventDefault();const id=tab.getAttribute('aria-controls');if(location.hash!=='#'+id)history.pushState(null,'','#'+id);showMainTab(id,{scroll:true});});tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%mainTabs.length;if(event.key==='ArrowLeft')next=(index+mainTabs.length-1)%mainTabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=mainTabs.length-1;if(next!==undefined){event.preventDefault();mainTabs[next].focus();mainTabs[next].click();}});});
window.addEventListener('popstate',()=>showMainTab(location.hash.slice(1),{scroll:true}));
window.addEventListener('hashchange',()=>{if(sectionIds.includes(location.hash.slice(1)))showMainTab(location.hash.slice(1),{scroll:true});});
document.querySelector('.primary').addEventListener('click',()=>showMainTab('itinerary'));
showMainTab(location.hash.slice(1));
const days = ['六','日','一','二','三'].map((weekday,i)=>({day:i+1,date:`02/${String(i+6).padStart(2,'0')}`,weekday}));
const tabs = document.querySelector('.tabs');
const panel = document.querySelector('#day-panel');
days.forEach((d,i)=>{const b=document.createElement('button');b.id=`tab-${i}`;b.setAttribute('role','tab');b.setAttribute('aria-controls','day-panel');b.innerHTML=`<small>DAY ${d.day}</small><b>${d.date}</b><span>星期${d.weekday}</span>`;b.addEventListener('click',()=>selectDay(i));b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%5;if(e.key==='ArrowLeft')next=(i+4)%5;if(e.key==='Home')next=0;if(e.key==='End')next=4;if(next!==undefined){e.preventDefault();selectDay(next);tabs.children[next].focus();}});tabs.append(b);});
function selectDay(i){const d=days[i];Array.from(tabs.children).forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;});panel.setAttribute('aria-labelledby',`tab-${i}`);if(i===0||i===4){const outbound=i===0;const stops=outbound?[
  ['07:20 → 08:25 · 航班 AE-301','高雄 KHH → 金門 KNH','機型 AT7，抵達金門。'],
  ['約 08:45 → 09:05 · 計程車','金門機場 → 金門港旅運中心','預估下機及取行李約 20 分鐘後出發，車程約 20 分鐘；實際時間視抵達、取行李及候車情況調整。'],
  ['10:30 → 11:10 · 船班','金門 → 廈門','馬可波羅1號輪 · 待出票；請確認報到時間與碼頭。']
]:[
  ['17:00 → 17:30 · 船班','廈門 → 金門','金瑞龍輪 · 待出票；請確認報到時間與碼頭。'],
  ['約 18:00 → 18:20 · 計程車','金門港旅運中心 → 金門機場','預留約 30 分鐘下船、入境及候車，車程約 20 分鐘；實際時間視通關、行李及候車情況調整，請留意班機報到截止時間。'],
  ['19:15 → 20:15 · 航班 AE-310','金門 KNH → 高雄 KHH','機型 AT7。']
];panel.innerHTML=`<div class="day-title"><span class="day-number">0${d.day}</span><div><p>2027/${d.date} · 星期${d.weekday}</p><h3>${outbound?'出發日':'返程日'}</h3></div><span class="badge">交通資訊</span></div><div class="slots">${stops.map(([time,title,detail])=>`<section><small>${time}</small><h4>${title}</h4><p>${detail}</p></section>`).join('')}</div><p class="day-bottom">${outbound?'住宿：悽泊．宿（廈門中山路八市店）':'金門入境、交通與航班報到需預留時間。'}<br>${outbound?'航班抵達後請留意船班報到時間；其他行程待補。':'返程其他安排待確認。'}</p>`;return;}if(i===2||i===3){const stops=i===2?[['時間待補','鼓浪嶼']]:[['上午 · 詳細時間待補','鍾鼓索道'],['索道之後 · 詳細時間待補','南普陀寺']];panel.innerHTML=`<div class="day-title"><span class="day-number">0${d.day}</span><div><p>2027/${d.date} · 星期${d.weekday}</p><h3>${i===2?'鼓浪嶼之旅':'鍾鼓索道與南普陀寺'}</h3></div><span class="badge">時間待補</span></div><div class="slots">${stops.map(([time,name])=>`<section><small>${time}</small><h4>${name}</h4><p>詳細安排待補。</p></section>`).join('')}</div><p class="day-bottom">交通：待確認　／　住宿：悽泊．宿（廈門中山路八市店）<br>其他行程與詳細時間稍後補上。</p>`;return;}if(i===1){panel.innerHTML=`<div class="day-title"><span class="day-number">02</span><div><p>2027/02/07 · 星期日</p><h3>土樓與漳州古城</h3></div><span class="badge">時間待補</span></div><div class="slots">${['土樓王','吃飯','雲水謠','漳州古城'].map((name,j)=>`<section><small>0${j+1} / 時間待補</small><h4>${name}</h4><p>詳細時間與安排待補。</p></section>`).join('')}</div><p class="day-bottom">交通：待確認　／　住宿：悽泊．宿（廈門中山路八市店）<br>詳細時間稍後補上。</p>`;return;}panel.innerHTML=`<div class="day-title"><span class="day-number">0${d.day}</span><div><p>2027/${d.date} · 星期${d.weekday}</p><h3>今日行程待規劃</h3></div><span class="badge">規劃中</span></div><div class="slots">${['上午','下午','晚上'].map((s,j)=>`<section><small>0${j+1} / ${s}</small><h4>留給新的期待</h4><p>景點、餐食與活動尚未安排。</p></section>`).join('')}</div><p class="day-bottom">交通：待確認　／　${i===4?'返程安排：待確認':'住宿：悽泊．宿（廈門中山路八市店）'}<br>這一天還是一張空白旅程，確認安排後將更新於此。</p>`;}
selectDay(0);
document.querySelector('#share').addEventListener('click',async()=>{const url=location.href.split('#')[0];const status=document.querySelector('#share-status');try{await navigator.clipboard.writeText(url);status.textContent='網站連結已複製，可以分享給旅伴了。';}catch{status.textContent=`請複製此連結：${url}`;}});
