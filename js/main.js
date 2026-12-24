window.addEventListener("scroll",()=>{const e=document.querySelector("nav");e&&(window.scrollY>50?e.classList.add("scrolled"):e.classList.remove("scrolled"))}),document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(e){const t=this.getAttribute("href");if("#"===t||""===t)return;const o=document.querySelector(t);o&&(e.preventDefault(),o.scrollIntoView({behavior:"smooth",block:"start"}))})});const faqItems=document.querySelectorAll(".faq-item");if(faqItems.forEach(e=>{e.addEventListener("toggle",function(){this.open})}),"loading"in HTMLImageElement.prototype){document.querySelectorAll('img[loading="lazy"]').forEach(e=>{e.dataset.src&&(e.src=e.dataset.src)})}else{const e=document.createElement("script");e.src="https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js",document.body.appendChild(e)}const revealElements=document.querySelectorAll(".reveal");if(revealElements.length>0){const e=new IntersectionObserver(t=>{t.forEach(t=>{t.isIntersecting&&(t.target.classList.add("active"),e.unobserve(t.target))})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});revealElements.forEach(t=>e.observe(t))}function debounce(e,t){let o;return function(...r){clearTimeout(o),o=setTimeout(()=>{clearTimeout(o),e(...r)},t)}}console.log("%c舒苑飲食文化 | Luxury Private Chef","color: #C9A227; font-size: 20px; font-weight: bold;"),console.log("%cWebsite by Professional Development Team","color: #888; font-size: 12px;"),window.addEventListener("scroll",debounce(()=>{},100)),document.querySelectorAll('a[href^="http"]').forEach(e=>{e.href.includes(window.location.hostname)||(e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer"))});const floatingBtns=document.querySelectorAll(".floating-btn");floatingBtns.forEach(e=>{(e.getAttribute("href")||"").includes("tel:")?e.setAttribute("aria-label","致電預約"):((e.getAttribute("href")||"").includes("line.me")||(e.getAttribute("href")||"").includes("lin.ee"))&&e.setAttribute("aria-label","LINE 諮詢")});const serviceCards=document.querySelectorAll(".service-card");serviceCards.forEach(e=>{e.addEventListener("mouseenter",function(){this.style.zIndex="10"}),e.addEventListener("mouseleave",function(){this.style.zIndex="1"})});const counters=document.querySelectorAll(".counter");if(counters.length>0){const e=new IntersectionObserver(t=>{t.forEach(t=>{if(t.isIntersecting){const o=t.target,r=parseInt(o.getAttribute("data-target"),10),s=o.getAttribute("data-suffix")||"",n=r/(1800/16);let c=0;const l=()=>{c+=n,c<r?(o.textContent=Math.ceil(c)+s,requestAnimationFrame(l)):o.textContent=r+s};l(),e.unobserve(o)}})},{threshold:.5});counters.forEach(t=>e.observe(t))}
/* Ads landing fix 2026-12-13: dedupe conversion, distinct GA4 events, preserve UTM/gclid, non-blocking CTA */
(function(){
  var KEYS=['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
  try{var q=new URLSearchParams(location.search),saved={};KEYS.forEach(function(k){if(q.get(k))saved[k]=q.get(k);});if(Object.keys(saved).length)sessionStorage.setItem('shuyuan_ads_params',JSON.stringify(saved));}catch(e){}
  function params(){try{return JSON.parse(sessionStorage.getItem('shuyuan_ads_params')||'{}');}catch(e){return{};}}
  function decorate(){var saved=params();if(!Object.keys(saved).length)return;document.querySelectorAll('a[href]').forEach(function(a){try{var u=new URL(a.getAttribute('href'),location.href);if(u.hostname!==location.hostname)return;KEYS.forEach(function(k){if(saved[k]&&!u.searchParams.get(k))u.searchParams.set(k,saved[k]);});a.setAttribute('href',u.pathname+u.search+u.hash);}catch(e){}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate);else decorate();
  var last={};
  function go(url,label){
    var now=Date.now();if(last[label]&&now-last[label]<1000){if(url)window.location=url;return false;}last[label]=now;
    try{if(window.gtag){gtag('event',label==='phone'?'phone_click':'line_click',{event_category:'contact',event_label:label,transport_type:'beacon'});gtag('event','conversion',{send_to:['AW-11459072287/OO6CCLSOzcgcEJ-ijtgq'],transport_type:'beacon',event_timeout:250});}}catch(e){}
    if(url){window.location=url;}return false;
  }
  window.gtag_report_conversion_phone=function(url){return go(url,'phone');};
  window.gtag_report_conversion_line=function(url){return go(url,'line');};
})();

/* 2026-12-14 全站統一右下角：電話/LINE 下方補查看檔期（原本方形金色樣式） */
/* 20261215 dedupe4 全站強去重：合併多個 floating-cta、移除區外任何 fixed/浮動查看檔期、區內只留一顆；load 後再掃一次防晚注入 */
(function(){
  function isSched(x){return (x.getAttribute("href")||"").indexOf("schedule.html")>-1||x.textContent.replace(/\s/g,"").indexOf("查看檔期")>-1;}
  function dedupe(){
    var ctas=document.querySelectorAll(".floating-cta"),cta=ctas[0];
    if(!cta){cta=document.createElement("div");cta.className="floating-cta";cta.innerHTML='<a href="tel:0911247783" class="floating-btn" aria-label="撥打電話">📞</a><a href="https://lin.ee/Tns33CH" class="floating-btn" aria-label="LINE 諮詢">💬</a>';document.body.appendChild(cta);}
    for(var i=1;i<ctas.length;i++){while(ctas[i].firstChild)cta.appendChild(ctas[i].firstChild);ctas[i].remove();}
    [].forEach.call(document.querySelectorAll("a"),function(x){
      if(cta.contains(x)||!isSched(x))return;if(x.closest&&x.closest("#navbar,.sidebar-nav,.nav-links,nav,header"))return;/*20261217 dedupe5:導覽連結不刪，只去重右下浮動*/
      var pos="",el=x;try{while(el&&el!==document.body){if(getComputedStyle(el).position==="fixed"){pos="fixed";break;}el=el.parentElement;}}catch(e){}
      if(pos==="fixed"||x.classList.contains("schedule-btn")||x.classList.contains("floating-btn"))x.remove();
    });
    var sched=[].filter.call(cta.querySelectorAll("a"),isSched);
    sched.slice(1).forEach(function(x){x.remove();});
    if(!sched.length){var a=document.createElement("a");a.href="/schedule.html";a.className="floating-btn schedule-btn";a.textContent="查看檔期";a.setAttribute("aria-label","查看檔期");cta.appendChild(a);}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",dedupe);else dedupe();
  window.addEventListener("load",function(){dedupe();setTimeout(dedupe,600);});
})();

;(function(){if(!document.querySelector('link[href*="lux-unify"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='/css/lux-unify.css?v=20261215navfix';document.head.appendChild(l)}})();
;(function(){function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}ready(function(){
 var nav=document.getElementById('navbar');
 if(!nav){nav=document.createElement('nav');nav.id='navbar';nav.innerHTML='<a href="/" class="logo"><img src="/assets/images/logo-256.webp" width="42" height="42" alt="舒苑飲食文化"><span class="logo-text">舒苑飲食文化<span class="logo-en">｜Luxury Private Chef</span></span></a><div class="nav-links"><a href="/">首頁</a><a href="/private-chef.html">主廚到府私廚</a><a href="/services.html">外燴服務項目</a><a href="/chef.html">專業主廚介紹</a><a href="/portfolio.html">團隊服務實例</a><a href="/menu.html">菜色方案參考</a><a href="/ingredients.html">嚴選食材</a><a href="/areas.html">服務地區</a><a href="/faq.html">Q&A</a></div><a href="/en/" class="lang-switch">EN</a><a href="/contact.html" class="nav-cta">預約諮詢</a>';document.body.insertBefore(nav,document.body.firstChild);document.body.style.paddingTop='72px';return}
 if(!nav.querySelector('.logo')){var a=document.createElement('a');a.href='/';a.className='logo';a.innerHTML='<img src="/assets/images/logo-256.webp" width="42" height="42" alt="舒苑飲食文化"><span class="logo-text">舒苑飲食文化</span>';nav.insertBefore(a,nav.firstChild)}
 if(!nav.querySelector('.nav-cta')){var c=document.createElement('a');c.href='/contact.html';c.className='nav-cta';c.textContent='預約諮詢';nav.appendChild(c)}
})})();
/* 20261214i-header-normalize */
;(function(){function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}ready(function(){
 var nav=document.getElementById('navbar'); if(!nav)return;
 var logo=nav.querySelector('.logo');
 if(logo&&!logo.querySelector('.logo-text')){var t=document.createElement('span');t.className='logo-text';t.textContent='舒苑飲食文化';logo.appendChild(t)}
 var links=nav.querySelector('.nav-links');
 var tog=nav.querySelector('.nav-toggle,.hm-btn');
 if(!tog){tog=document.createElement('button');tog.className='nav-toggle';tog.setAttribute('aria-label','開啟導覽');tog.innerHTML='<span></span>'}
 if(!tog.querySelector('span'))tog.innerHTML='<span></span>';
 var lang=nav.querySelector('.lang-switch');
 if(!lang){lang=document.createElement('a');lang.href='/en/';lang.className='lang-switch';lang.textContent='EN'}
 var cta=nav.querySelector('.nav-cta');
 if(!cta){cta=document.createElement('a');cta.href='/contact.html';cta.className='nav-cta';cta.textContent='預約諮詢'}
 [logo,links,tog,lang,cta].forEach(function(el){if(el)nav.appendChild(el)});
})})();

/* 20261215 LINE prefill concise v2: Chinese source name + dining time + dietary restrictions */
(function(){
  function sourceName(){
    var map={'/':'首頁','/index.html':'首頁','/private-chef.html':'主廚到府私廚','/services.html':'外燴服務項目','/chef.html':'專業主廚介紹','/chef-team.html':'大師級師資團隊','/portfolio.html':'團隊服務實例','/menu.html':'菜色方案參考','/ingredients.html':'嚴選食材','/areas.html':'服務地區','/faq.html':'常見問題','/schedule.html':'預約檔期','/budget-planning.html':'預算規劃','/kitchen-venue-check.html':'廚房場地','/corporate-compliance.html':'企業合規','/seasonal-table.html':'季節餐桌','/private-yacht-chef.html':'私人遊艇私廚','/private-jet-catering.html':'私人飛機餐','/business-aviation-private-chef.html':'商務航空私廚','/contact.html':'預約諮詢','/corporate-catering.html':'企業精品外燴','/vip-banquet.html':'VIP董事長餐宴','/family-banquet.html':'到府豪宅家宴','/event-integration.html':'宴會一條龍整合服務','/private-chef-taipei.html':'台北到府私廚','/private-chef-taichung.html':'台中到府私廚','/private-chef-taoyuan.html':'桃園到府私廚','/private-chef-kaohsiung.html':'高雄到府私廚'};
    if(map[location.pathname])return map[location.pathname];
    var t=(document.title||'').split(/[｜|]/)[0].trim();
    return t||'官網';
  }
  function buildUrl(){
    var msg=[
      '您好，我想詢問到府私廚／外燴（來源：'+sourceName()+'）',
      '姓名：',
      '電話：',
      '日期：',
      '用餐時間：',
      '人數：',
      '餐宴形式：',
      '預算：',
      '飲食禁忌：',
      '地址：'
    ].join('\n');
    return 'https://line.me/R/oaMessage/@599cjpvr/?'+encodeURIComponent(msg);
  }
  function apply(){
    var url=buildUrl();
    document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]').forEach(function(a){
      if(a.dataset.linePrefill==='20261217addr')return;
      a.dataset.linePrefill='20261217addr';
      /* 20261223: 只改 href 到官方 @599cjpvr 預填；不攔截點擊、不重複送 Ads 轉換，
         追蹤由 ga4-events.js capture 統一處理，target=_blank 也照常生效。 */
      a.removeAttribute('onclick');
      a.href=url;
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  setTimeout(apply,300);setTimeout(apply,1200);
})();

/* 20261215navfix2 single-handler (old original/j/m bindings removed; homepage defer caused late double-bind): mobile hamburger guaranteed visible + single-bind + self-contained styles (does not depend on lux-unify cache) */
;(function(){
 function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}
 ready(function(){
  try{
/*20261215 herofix*/if(!document.getElementById('herofix-20261215')){var hf=document.createElement('style');hf.id='herofix-20261215';hf.textContent='.page-hero{height:auto!important;min-height:340px!important;padding:3rem 0!important}.page-hero-content{padding-top:1rem!important;padding-bottom:1rem!important}@media(max-width:768px){.page-hero{min-height:0!important;padding:2.2rem 0!important}.page-hero-content h1{font-size:1.9rem!important;line-height:1.35!important}}';document.head.appendChild(hf)}
/* 20261215 navstatic2: static labels are source of truth; mobile hero never under fixed header */
   if(!document.getElementById('navstatic2-20261215')){var hs=document.createElement('style');hs.id='navstatic2-20261215';hs.textContent='@media(max-width:1024px){body{padding-top:78px!important}.page-hero-content{padding-top:28px!important}.breadcrumb-nav{margin-top:0!important}}@media(min-width:1025px) and (max-width:1320px){#navbar{gap:4px!important;padding:9px 8px!important}#navbar .logo-text{font-size:13px!important}#navbar .nav-links a{font-size:12px!important;padding:8px 5px!important}#navbar .nav-more-btn{font-size:12px!important;padding:7px 8px!important}}';document.head.appendChild(hs)}
   if(!document.getElementById('navfix-20261215')){
    var st=document.createElement('style');st.id='navfix-20261215';
    st.textContent=[
     '#navbar{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:10002!important;display:flex!important;align-items:center!important;gap:8px!important;padding:9px 12px!important;min-height:62px!important;box-sizing:border-box!important;background:rgba(10,9,8,.97)!important;border-bottom:1px solid rgba(212,175,55,.55)!important;overflow:visible!important}',
     '#navbar .logo{order:1!important;display:inline-flex!important;align-items:center!important;gap:8px!important;min-width:0!important;margin:0!important;text-decoration:none!important}',
     '#navbar .logo img{width:38px!important;height:38px!important;object-fit:contain!important;flex:0 0 auto!important}',
     '#navbar .logo-text{display:block!important;color:#f3d27a!important;font-size:15px!important;font-weight:700!important;letter-spacing:.08em!important;white-space:nowrap!important;visibility:visible!important;opacity:1!important}',
     '#navbar .nav-links{order:2!important}',
     '#navbar .nav-toggle,#navbar .hm-btn{order:3!important;position:relative!important;top:auto!important;right:auto!important;left:auto!important;display:block!important;visibility:visible!important;opacity:1!important;width:42px!important;height:42px!important;min-width:42px!important;flex:0 0 42px!important;margin:0 0 0 auto!important;padding:0!important;border:1px solid rgba(212,175,55,.7)!important;border-radius:2px!important;background:#14110c!important;cursor:pointer!important;pointer-events:auto!important;z-index:10003!important;-webkit-tap-highlight-color:transparent!important;touch-action:manipulation!important}',
     '#navbar .nav-toggle span,#navbar .hm-btn span{display:block!important;position:absolute!important;left:50%!important;top:50%!important;width:24px!important;height:3px!important;background:#fff!important;border-radius:2px!important;transform:translate(-50%,-50%)!important;pointer-events:none!important}',
     '#navbar .nav-toggle span::before,#navbar .nav-toggle span::after,#navbar .hm-btn span::before,#navbar .hm-btn span::after{content:""!important;display:block!important;position:absolute!important;left:0!important;width:24px!important;height:3px!important;background:#fff!important;border-radius:2px!important}',
     '#navbar .nav-toggle span::before,#navbar .hm-btn span::before{top:-8px!important}',
     '#navbar .nav-toggle span::after,#navbar .hm-btn span::after{top:8px!important}',
     '#navbar .nav-toggle.active span,#navbar .hm-btn.active span{background:transparent!important}',
     '#navbar .nav-toggle.active span::before,#navbar .hm-btn.active span::before{top:0!important;transform:rotate(45deg)!important}',
     '#navbar .nav-toggle.active span::after,#navbar .hm-btn.active span::after{top:0!important;transform:rotate(-45deg)!important}',
     '#navbar .lang-switch{order:4!important;display:inline-flex!important;align-items:center!important;color:#f3d27a!important;border:1px solid rgba(212,175,55,.8)!important;border-radius:2px!important;padding:7px 9px!important;font-size:12px!important;text-decoration:none!important;white-space:nowrap!important;flex:0 0 auto!important}',
     '#navbar .nav-cta{order:5!important;display:inline-flex!important;align-items:center!important;color:#140e02!important;background:linear-gradient(145deg,#f5d67b,#c9a227)!important;border-radius:2px!important;padding:9px 11px!important;font-size:13px!important;font-weight:800!important;text-decoration:none!important;white-space:nowrap!important;flex:0 0 auto!important}',
     '.sidebar-nav,.hm-nav{position:fixed!important;left:0!important;top:0!important;width:292px!important;max-width:86vw!important;height:100dvh!important;background:#0d0b09!important;border-right:1px solid rgba(212,175,55,.45)!important;z-index:10001!important;transform:translateX(-105%)!important;transition:transform .3s ease!important;overflow-y:auto!important;padding:84px 0 28px!important;box-sizing:border-box!important;visibility:visible!important}',
     '.sidebar-nav.active,.hm-nav.active{transform:translateX(0)!important}',
     '.sidebar-nav a,.hm-nav a{display:block!important;color:#f3ead2!important;text-decoration:none!important;font-size:15px!important;letter-spacing:.1em!important;padding:13px 26px!important;border-bottom:1px solid rgba(212,175,55,.12)!important}',
     '.sidebar-overlay,.hm-overlay{position:fixed!important;inset:0!important;background:rgba(0,0,0,.62)!important;z-index:10000!important;opacity:0!important;pointer-events:none!important;transition:opacity .3s!important}',
     '.sidebar-overlay.active,.hm-overlay.active{opacity:1!important;pointer-events:auto!important}',
     '@media(min-width:1025px){#navbar .nav-toggle,#navbar .hm-btn{display:none!important}#navbar .nav-links{display:flex!important;align-items:center!important;gap:2px!important;margin-left:auto!important}#navbar .nav-links a{color:#e8dfc8!important;text-decoration:none!important;font-size:13px!important;padding:9px 10px!important;white-space:nowrap!important}}',
     '@media(max-width:1024px){#navbar .nav-links{display:none!important}#navbar .logo-en{display:none!important}}',
     '@media(max-width:400px){#navbar{gap:5px!important;padding:8px!important}#navbar .logo img{width:34px!important;height:34px!important}#navbar .logo-text{font-size:13px!important;letter-spacing:.03em!important}#navbar .nav-toggle,#navbar .hm-btn{width:38px!important;min-width:38px!important;flex-basis:38px!important}#navbar .lang-switch{padding:6px 7px!important}#navbar .nav-cta{padding:8px 9px!important;font-size:12px!important}}'
    ].join('\n');
    document.head.appendChild(st);
   }
   var nav=document.getElementById('navbar'); if(!nav)return;
   var tog=nav.querySelector('.nav-toggle,.hm-btn');
   if(!tog){tog=document.createElement('button');tog.className='nav-toggle';tog.innerHTML='<span></span>';nav.appendChild(tog)}
   if(!tog.querySelector('span'))tog.innerHTML='<span></span>';
   tog.setAttribute('aria-label','開啟導覽');tog.setAttribute('type','button');
   /* clone strips every older click handler (double-toggle bug), then bind exactly once below */
   var fresh=tog.cloneNode(true);fresh.removeAttribute('onclick');tog.parentNode.replaceChild(fresh,tog);tog=fresh;
   var side=document.querySelector('.sidebar-nav,.hm-nav');
   var ov=document.querySelector('.sidebar-overlay,.hm-overlay');
   /* 20261221 navslim: grouped hamburger, cities folded into 服務地區 entry only */
   var groups=[
    ['主廚到府私廚',[['/private-chef.html','主廚到府私廚總覽'],['/private-chef-recommendation-guide.html','私廚外燴推薦指南'],['/areas.html','服務地區']]],
    ['外燴服務項目',[['/services.html','外燴服務項目總覽'],['/corporate-catering.html','企業精品外燴'],['/vip-banquet.html','VIP董事長餐宴'],['/family-banquet.html','到府豪宅家宴'],['/buffet-catering-taipei.html','Buffet自助餐外燴'],['/private-yacht-chef.html','私人遊艇私廚'],['/private-jet-catering.html','私人飛機餐'],['/business-aviation-private-chef.html','商務航空私廚']]],
    ['專業主廚介紹',[['/chef.html','專業主廚介紹'],['/chef-team.html','大師級師資團隊'],['/about.html','關於舒苑'],['/ingredients.html','嚴選食材'],['/seasonal-table.html','季節餐桌']]],
    ['團隊服務實例',[['/portfolio.html','團隊服務實例・作品圖庫'],['/private-chef-cases.html','全部案例列表'],['/videos.html','餐宴影片'],['/guest-review.html','客人評價'],['/blog/index.html','私廚專欄']]],
    ['菜色方案參考',[['/menu.html','菜色方案參考'],['/budget-planning.html','預算規劃'],['/schedule.html','預約檔期'],['/kitchen-venue-check.html','廚房場地'],['/corporate-compliance.html','企業合規'],['/faq.html','常見問題 Q&A'],['/contact.html','預約諮詢']]]
   ];
   if(!side){side=document.createElement('div');side.className='sidebar-nav';document.body.appendChild(side)}
   if(!ov){ov=document.createElement('div');ov.className='sidebar-overlay';document.body.appendChild(ov)}
   side.innerHTML='';
   var home=document.createElement('a');home.href='/';home.textContent='首頁';home.className='side-home';side.appendChild(home);
   groups.forEach(function(g){
     var h=document.createElement('div');h.className='side-group';h.textContent=g[0];side.appendChild(h);
     g[1].forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];side.appendChild(a)});
   });
   var en=document.createElement('a');en.href='/en/';en.textContent='EN / English';side.appendChild(en);
   if(!document.getElementById('navgroup-20261221')){
     var gs=document.createElement('style');gs.id='navgroup-20261221';
     gs.textContent='.sidebar-nav .side-home{color:#f3d27a!important;font-weight:800!important}.sidebar-nav .side-group{color:#c9a227;font-size:12px;font-weight:800;letter-spacing:.28em;padding:20px 26px 6px;border-bottom:1px solid rgba(212,175,55,.35)}.sidebar-nav a{padding:10px 26px!important;font-size:14.5px!important}#navbar .nav-more-drop{min-width:250px!important;max-height:78vh;overflow-y:auto}#navbar .nav-more-drop .drop-group{color:#c9a227;font-size:11px;font-weight:800;letter-spacing:.28em;padding:14px 18px 4px;border-bottom:1px solid rgba(212,175,55,.3)}';
     document.head.appendChild(gs);
   }
   var primary=[['/','首頁'],['/private-chef.html','主廚到府私廚'],['/services.html','外燴服務項目'],['/chef.html','專業主廚介紹'],['/portfolio.html','團隊服務實例'],['/menu.html','菜色方案參考']];
   var dl=nav.querySelector('.nav-links');
   if(!dl){dl=document.createElement('div');dl.className='nav-links';nav.appendChild(dl)}
   dl.innerHTML='';
   primary.forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];dl.appendChild(a)});
   var wrap=document.createElement('span');wrap.className='nav-more';
   var btn=document.createElement('button');btn.type='button';btn.className='nav-more-btn';btn.textContent='全部分頁 ▾';btn.setAttribute('aria-expanded','false');
   var drop=document.createElement('div');drop.className='nav-more-drop';
   groups.forEach(function(g){
     var h=document.createElement('div');h.className='drop-group';h.textContent=g[0];drop.appendChild(h);
     g[1].forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];drop.appendChild(a)});
   });
   wrap.appendChild(btn);wrap.appendChild(drop);dl.appendChild(wrap);
   if(!document.getElementById('navsync-20261215')){
     var ns=document.createElement('style');ns.id='navsync-20261215';
     ns.textContent='#navbar .nav-links a{padding:9px 7px!important}#navbar .nav-links{flex:0 1 auto!important;min-width:0!important}#navbar .nav-more{position:relative!important;display:inline-flex!important;flex:0 0 auto!important}#navbar .nav-more-btn{display:inline-flex!important;visibility:visible!important;opacity:1!important;background:rgba(212,175,55,.14)!important;border:1px solid rgba(212,175,55,.65)!important;border-radius:2px!important;color:#f3d27a!important;font-size:13px!important;font-weight:700!important;letter-spacing:.08em!important;padding:8px 11px!important;cursor:pointer!important;white-space:nowrap!important;font-family:inherit!important}#navbar .nav-more-drop{display:none!important;position:absolute!important;top:calc(100% + 8px)!important;right:0!important;min-width:200px!important;background:#0d0b09!important;border:1px solid rgba(212,175,55,.55)!important;padding:6px 0!important;z-index:10005!important;box-shadow:0 18px 40px rgba(0,0,0,.55)!important}#navbar .nav-more:hover .nav-more-drop,#navbar .nav-more.open .nav-more-drop{display:block!important}#navbar .nav-more-drop a{display:block!important;padding:10px 18px!important;font-size:14px!important;color:#f3ead2!important}#navbar .nav-more-drop a:hover{background:rgba(212,175,55,.14)!important;color:#f3d27a!important}@media(max-width:1024px){#navbar .nav-links{display:none!important}}';
     document.head.appendChild(ns);
   }
   btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=wrap.classList.toggle('open');btn.setAttribute('aria-expanded',String(o))});
   document.addEventListener('click',function(e){if(!wrap.contains(e.target)){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
   function close(){side.classList.remove('active');ov.classList.remove('active');tog.classList.remove('active');tog.setAttribute('aria-expanded','false')}
   /* capture-phase single handler wins over older double-bind handlers; stopImmediatePropagation prevents double toggle */
   tog.addEventListener('click',function(e){
     e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
     var open=!side.classList.contains('active');
     side.classList.toggle('active',open);ov.classList.toggle('active',open);tog.classList.toggle('active',open);
     tog.setAttribute('aria-expanded',String(open));
   });
   ov.addEventListener('click',function(e){e.preventDefault();close()},true);
   side.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setTimeout(close,80)})});
   document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }catch(err){if(window.console)console.error('navfix',err)}
 });
})();

/* 20261217 en-main: English main pages, corresponding zh/en switch, English LINE prefill */
(function(){
 var ENMAP={'/':'/en/','/index.html':'/en/','/private-chef.html':'/en/private-chef.html','/private-chef-recommendation-guide.html':'/en/private-chef-recommendation-guide.html','/services.html':'/en/services.html','/chef.html':'/en/chef.html','/portfolio.html':'/en/portfolio.html','/menu.html':'/en/menu.html','/schedule.html':'/en/schedule.html','/budget-planning.html':'/en/budget-planning.html','/contact.html':'/en/contact.html'};
 var isEn=location.pathname.indexOf('/en/')===0;
 function apply(){
  document.querySelectorAll('.lang-switch').forEach(function(a){
   if(isEn){var zh=location.pathname.replace('/en/','/');if(zh==='/index.html')zh='/';a.href=zh;a.textContent='中文';}
   else{a.href=ENMAP[location.pathname]||'/en/';a.textContent='EN';}
  });
  if(!isEn)return;
  var labels={'首頁':'Home','主廚到府私廚':'Private Chef','外燴服務項目':'Catering Services','專業主廚介紹':'Our Chefs','大師級師資團隊':'Chef Team','團隊服務實例':'Event Highlights','菜色方案參考':'Sample Menus','嚴選食材':'Ingredients','服務地區':'Areas','預約檔期':'Availability','預算規劃':'Budget','廚房場地':'Venue Check','企業合規':'Corporate','季節餐桌':'Seasonal','私人遊艇私廚':'Yacht Chef','私人飛機餐':'Jet Catering','商務航空私廚':'Aviation Chef','預約諮詢':'Book Now','查看檔期':'Availability','EN / English':'中文'};
  document.querySelectorAll('#navbar a,.sidebar-nav a').forEach(function(a){
   var t=a.textContent.trim();if(labels[t])a.textContent=labels[t];
   var href=a.getAttribute('href')||'';
   if(ENMAP[href])a.setAttribute('href',ENMAP[href]);
  });
  document.querySelectorAll('.schedule-btn').forEach(function(a){a.textContent='Availability';a.href='/en/schedule.html';});
  var msg=['Hello, I would like to inquire about private chef / catering (source: English site)','Name:','Phone (WhatsApp):','Date:','Time (Lunch 12:00 / Dinner 18:00):','Guests:','Event format:','Budget:','Dietary restrictions:','Address:'].join('\n');
  var url='https://line.me/R/oaMessage/@599cjpvr/?'+encodeURIComponent(msg);
  document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]').forEach(function(a){a.href=url;});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
 setTimeout(apply,400);setTimeout(apply,1400);
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'';if(h.indexOf('lin.ee')<0&&h.indexOf('line.me')<0)return;var msg=['Hello, I would like to inquire about private chef / catering (source: English site)','Name:','Phone (WhatsApp):','Date:','Time (Lunch 12:00 / Dinner 18:00):','Guests:','Event format:','Budget:','Dietary restrictions:','Address:'].join('\n');a.href='https://line.me/R/oaMessage/@599cjpvr/?'+encodeURIComponent(msg);a.removeAttribute('onclick');},true);
})();

/* 20261221 LINE prefill 9-field final override (executive decision):
   every LINE button sitewide (incl. Taipei/guide header & hero) opens the
   official account with the approved 9 fields + Chinese source page name.
   Runs last and on click capture so inline onclick / older scripts cannot
   downgrade it to a one-line message. English pages keep English prefill. */
;(function(){
 if(location.pathname.indexOf('/en/')===0)return;
 var MAP={'/':'首頁','/index.html':'首頁','/private-chef.html':'主廚到府私廚','/services.html':'外燴服務項目','/chef.html':'專業主廚介紹','/chef-team.html':'大師級師資團隊','/portfolio.html':'團隊服務實例','/private-chef-cases.html':'團隊服務實例','/menu.html':'菜色方案參考','/ingredients.html':'嚴選食材','/areas.html':'服務地區','/faq.html':'常見問題','/schedule.html':'預約檔期','/budget-planning.html':'預算規劃','/kitchen-venue-check.html':'廚房場地','/corporate-compliance.html':'企業合規','/seasonal-table.html':'季節餐桌','/private-yacht-chef.html':'私人遊艇私廚','/private-jet-catering.html':'私人飛機餐','/business-aviation-private-chef.html':'商務航空私廚','/contact.html':'預約諮詢','/corporate-catering.html':'企業精品外燴','/vip-banquet.html':'VIP董事長餐宴','/family-banquet.html':'到府豪宅家宴','/event-integration.html':'宴會一條龍整合服務','/private-chef-taipei.html':'台北到府私廚','/private-chef-recommendation-guide.html':'私廚外燴推薦指南','/private-chef-newtaipei.html':'新北到府私廚','/private-chef-taichung.html':'台中到府私廚','/private-chef-taoyuan.html':'桃園到府私廚','/private-chef-hsinchu.html':'新竹到府私廚','/private-chef-miaoli.html':'苗栗到府私廚','/private-chef-yilan.html':'宜蘭到府私廚','/private-chef-kaohsiung.html':'高雄到府私廚','/buffet-catering-taipei.html':'台北Buffet自助餐外燴','/guest-review.html':'客人評價','/about.html':'關於舒苑','/videos.html':'餐宴影片'};
 function sourceName(){if(MAP[location.pathname])return MAP[location.pathname];var t=(document.title||'').split(/[｜|]/)[0].trim();return t||'官網';}
 function buildUrl(){var msg=['您好，我想詢問到府私廚／外燴（來源：'+sourceName()+'）','姓名：','電話：','日期：','用餐時間：','人數：','餐宴形式：','預算：','飲食禁忌：','地址：'].join('\n');return 'https://line.me/R/oaMessage/@599cjpvr/?'+encodeURIComponent(msg);}
 function isLine(a){var h=(a.getAttribute('href')||'');return h.indexOf('lin.ee')>-1||h.indexOf('line.me')>-1;}
 function apply(){var url=buildUrl();document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]').forEach(function(a){a.href=url;a.removeAttribute('onclick');a.dataset.linePrefill='20261221line599';});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
 setTimeout(apply,300);setTimeout(apply,1200);setTimeout(apply,2500);
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||!isLine(a))return;var url=buildUrl();if(a.href!==url)a.href=url;},true);
})();
/*20261224 P0-3 手機轉換修復保底CSS，不動LINE預填與追蹤*/
;(function(){if(document.getElementById('p03-mobile-fix-20261224'))return;var st=document.createElement('style');st.id='p03-mobile-fix-20261224';st.textContent="\n/* 20261224 P0-3 \u624b\u6a5f\u8f49\u63db\u4fee\u5fa9\uff1a\u6d6e\u52d5\u9215\u5e95\u90e8\u6a6b\u5217\u4e0d\u906e\u5167\u6587\u3001hero\u586b\u6eff\u3001\u8868\u683c\u4e0d\u6a6b\u6372 */\n@media(max-width:900px){\n body{padding-bottom:76px!important}\n .floating-cta,.floating-contact,.float-contact,.quick-contact,.fixed-cta{position:fixed!important;left:8px!important;right:8px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;flex-direction:row!important;align-items:stretch!important;gap:8px!important;transform:none!important;opacity:1!important;z-index:999!important}\n .floating-cta .floating-btn,.floating-cta a{flex:1 1 0!important;width:auto!important;min-width:0!important;height:48px!important;min-height:48px!important;padding:0 6px!important;font-size:15px!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:3px!important;white-space:nowrap!important}\n .page-hero{min-height:0!important}\n .page-hero-bg{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}\n table{width:100%!important;table-layout:fixed!important}\n th,td{padding:.55rem .45rem!important;font-size:14px!important;line-height:1.55!important;overflow-wrap:anywhere!important;word-break:break-word!important;min-width:0!important}\n}\n@media(max-width:640px){\n th,td{font-size:13.5px!important;padding:.5rem .35rem!important}\n}\n";(document.head||document.documentElement).appendChild(st);})();

/* 20261224 P0-3 table stack v2 + floating text labels */
;(function(){
 function fix(){
  document.querySelectorAll('table').forEach(function(t){
   var heads=[].map.call(t.querySelectorAll('tr:first-child th'),function(x){return x.textContent.trim()});
   if(!heads.length)heads=[].map.call(t.querySelectorAll('thead th'),function(x){return x.textContent.trim()});
   t.querySelectorAll('tr').forEach(function(r){[].forEach.call(r.children,function(c,i){if(c.tagName==='TD'&&heads[i])c.setAttribute('data-label',heads[i])})});
  });
  document.querySelectorAll('.floating-cta .floating-btn').forEach(function(a){
   var h=a.getAttribute('href')||'';
   if(h.indexOf('tel:')===0)a.textContent='電話';
   else if(h.indexOf('lin.ee')>-1||h.indexOf('line.me')>-1)a.textContent='LINE';
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 window.addEventListener('load',function(){fix();setTimeout(fix,700)});
})();

/* 20261224 P0-3 table stack v3 injected last: full-width stack + opaque floating */
;(function(){var st=document.createElement('style');st.id='p03-table-stack-v3';st.textContent='@media(max-width:900px){html body table,html body .sy-tpe-table table,html body .sy-rankone table{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;overflow:visible!important}html body table thead{display:none!important}html body table tbody,html body table tfoot{display:block!important;width:100%!important;box-sizing:border-box!important}html body table tr{display:block!important;width:100%!important;max-width:none!important;margin:0 0 12px!important;box-sizing:border-box!important;border:1px solid rgba(212,175,55,.45)!important;background:#111!important}html body table tr:has(>th){display:none!important}html body table td{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;border:0!important;border-bottom:1px solid rgba(212,175,55,.22)!important;padding:10px 12px!important;overflow-wrap:anywhere!important;word-break:break-word!important}html body table td:last-child{border-bottom:0!important}html body table td[data-label]:before{content:attr(data-label);display:block;color:#ffe9a8;font-weight:800;font-size:13px;margin-bottom:3px}html body .sy-tpe-table,html body .sy-tpe-catering,html body .sy-rankone{width:100%!important;max-width:none!important;box-sizing:border-box!important;overflow:visible!important}html body .floating-cta{opacity:1!important;background:#0b0b0b!important;backdrop-filter:none!important}html body .floating-cta .floating-btn{opacity:1!important;background:#d4af37!important;background-image:none!important;color:#111!important;backdrop-filter:none!important;text-shadow:none!important}html body .floating-cta .schedule-btn{opacity:1!important;background:#111!important;background-image:none!important;color:#ffe9a8!important}}';(document.head||document.documentElement).appendChild(st);})();
