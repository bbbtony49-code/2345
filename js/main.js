window.addEventListener("scroll",()=>{const e=document.querySelector("nav");e&&(window.scrollY>50?e.classList.add("scrolled"):e.classList.remove("scrolled"))}),document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(e){const t=this.getAttribute("href");if("#"===t||""===t)return;const o=document.querySelector(t);o&&(e.preventDefault(),o.scrollIntoView({behavior:"smooth",block:"start"}))})});const faqItems=document.querySelectorAll(".faq-item");if(faqItems.forEach(e=>{e.addEventListener("toggle",function(){this.open})}),"loading"in HTMLImageElement.prototype){document.querySelectorAll('img[loading="lazy"]').forEach(e=>{e.dataset.src&&(e.src=e.dataset.src)})}else{const e=document.createElement("script");e.src="https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js",document.body.appendChild(e)}const revealElements=document.querySelectorAll(".reveal");if(revealElements.length>0){const e=new IntersectionObserver(t=>{t.forEach(t=>{t.isIntersecting&&(t.target.classList.add("active"),e.unobserve(t.target))})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});revealElements.forEach(t=>e.observe(t))}function debounce(e,t){let o;return function(...r){clearTimeout(o),o=setTimeout(()=>{clearTimeout(o),e(...r)},t)}}console.log("%c舒苑飲食文化 | Luxury Private Chef","color: #C9A227; font-size: 20px; font-weight: bold;"),console.log("%cWebsite by Professional Development Team","color: #888; font-size: 12px;"),window.addEventListener("scroll",debounce(()=>{},100)),document.querySelectorAll('a[href^="http"]').forEach(e=>{e.href.includes(window.location.hostname)||(e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer"))});const floatingBtns=document.querySelectorAll(".floating-btn");floatingBtns.forEach(e=>{e.getAttribute("href").includes("tel:")?e.setAttribute("aria-label","致電預約"):(e.getAttribute("href").includes("line.me")||e.getAttribute("href").includes("lin.ee"))&&e.setAttribute("aria-label","LINE 諮詢")});const serviceCards=document.querySelectorAll(".service-card");serviceCards.forEach(e=>{e.addEventListener("mouseenter",function(){this.style.zIndex="10"}),e.addEventListener("mouseleave",function(){this.style.zIndex="1"})});const counters=document.querySelectorAll(".counter");if(counters.length>0){const e=new IntersectionObserver(t=>{t.forEach(t=>{if(t.isIntersecting){const o=t.target,r=parseInt(o.getAttribute("data-target"),10),s=o.getAttribute("data-suffix")||"",n=r/(1800/16);let c=0;const l=()=>{c+=n,c<r?(o.textContent=Math.ceil(c)+s,requestAnimationFrame(l)):o.textContent=r+s};l(),e.unobserve(o)}})},{threshold:.5});counters.forEach(t=>e.observe(t))}document.addEventListener("DOMContentLoaded",()=>{const e=document.querySelector(".sidebar-overlay"),t=document.querySelector(".sidebar-nav"),o=document.querySelector(".nav-toggle");console.log("🔍 側邊菜單初始化檢查："),console.log("✓ navToggle:",o?"✅ 找到":"❌ 未找到"),console.log("✓ sidebarNav:",t?"✅ 找到":"❌ 未找到"),console.log("✓ sidebarOverlay:",e?"✅ 找到":"❌ 未找到"),o&&t&&e?(console.log("✅ 所有元素已找到，開始綁定事件..."),o.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation();const s=t.classList.contains("active");console.log("🔄 漢堡菜單點擊 - 當前狀態:",s?"active":"inactive"),t.classList.toggle("active"),e.classList.toggle("active"),o.setAttribute("aria-expanded",String(!s)),o.classList.toggle("active"),console.log("✓ 狀態已切換 - 新狀態:",t.classList.contains("active")?"active":"inactive")}),e.addEventListener("click",r=>{r.preventDefault(),console.log("🖱️  蒙層點擊 - 關閉菜單"),t.classList.remove("active"),e.classList.remove("active"),o.classList.remove("active"),o.setAttribute("aria-expanded","false")}),t.querySelectorAll("a").forEach((r,s)=>{r.addEventListener("click",n=>{console.log(`🔗 菜單項目 #${s+1} 點擊:`,r.href),setTimeout(()=>{t.classList.remove("active"),e.classList.remove("active"),o.classList.remove("active"),o.setAttribute("aria-expanded","false")},100)})}),console.log("✅ 所有事件綁定完成！")):(console.error("❌ 側邊菜單初始化失敗 - 缺少必要元素"),o||console.error("  - navToggle 未找到"),t||console.error("  - sidebarNav 未找到"),e||console.error("  - sidebarOverlay 未找到"))});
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
document.addEventListener("DOMContentLoaded",function(){
  var cta=document.querySelector(".floating-cta");
  if(!cta){
    cta=document.createElement("div");cta.className="floating-cta";
    cta.innerHTML='<a href="tel:0911247783" class="floating-btn" aria-label="撥打電話">📞</a><a href="https://lin.ee/Tns33CH" class="floating-btn" aria-label="LINE 諮詢">💬</a>';
    document.body.appendChild(cta);
  }
  if(!cta.querySelector('a[href$="schedule.html"]')){
    var a=document.createElement("a");
    a.href="/schedule.html";a.className="floating-btn schedule-btn";a.textContent="查看檔期";a.setAttribute("aria-label","查看檔期");
    cta.appendChild(a);
  }
});

;(function(){if(!document.querySelector('link[href*="lux-unify"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='/css/lux-unify.css?v=20261215navfix';document.head.appendChild(l)}})();
;(function(){function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}ready(function(){
 var nav=document.getElementById('navbar');
 if(!nav){nav=document.createElement('nav');nav.id='navbar';nav.innerHTML='<a href="/" class="logo"><img src="/assets/images/logo-256.webp" width="42" height="42" alt="舒苑飲食文化"><span class="logo-text">舒苑飲食文化<span class="logo-en">｜Luxury Private Chef</span></span></a><div class="nav-links"><a href="/">首頁</a><a href="/private-chef.html">到府私廚</a><a href="/services.html">服務項目</a><a href="/chef.html">主廚介紹</a><a href="/portfolio.html">服務實例</a><a href="/menu.html">菜單方案</a><a href="/ingredients.html">嚴選食材</a><a href="/areas.html">服務地區</a><a href="/faq.html">Q&A</a></div><a href="/en/" class="lang-switch">EN</a><a href="/contact.html" class="nav-cta">預約諮詢</a>';document.body.insertBefore(nav,document.body.firstChild);document.body.style.paddingTop='72px';return}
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

/* 20261214j-sidebar: schedule header hamburger site-wide */
;(function(){var hadSidebar=!!document.querySelector('.sidebar-nav');
function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}
ready(function(){
 var nav=document.getElementById('navbar'); if(!nav)return;
 var tog=nav.querySelector('.nav-toggle,.hm-btn'); if(!tog)return;
 if(hadSidebar)return; /* old pages: original handler binds */
 var links=[['/','首頁'],['/private-chef.html','到府私廚'],['/services.html','服務項目'],['/chef.html','主廚介紹'],['/chef-team.html','主廚團隊'],['/portfolio.html','服務實例'],['/menu.html','菜單方案'],['/ingredients.html','嚴選食材'],['/areas.html','服務地區'],['/faq.html','Q&A'],['/schedule.html','預約檔期'],['/budget-planning.html','預算規劃'],['/kitchen-venue-check.html','廚房場地'],['/corporate-compliance.html','企業合規'],['/seasonal-table.html','季節餐桌'],['/private-yacht-chef.html','私人遊艇私廚'],['/private-jet-catering.html','私人飛機餐'],['/business-aviation-private-chef.html','商務航空私廚'],['/en/','EN / English'],['/contact.html','預約諮詢']];
 var side=document.createElement('div');side.className='sidebar-nav';
 side.innerHTML=links.map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>'}).join('');
 var ov=document.createElement('div');ov.className='sidebar-overlay';
 document.body.appendChild(ov);document.body.appendChild(side);
 function close(){side.classList.remove('active');ov.classList.remove('active');tog.classList.remove('active');tog.setAttribute('aria-expanded','false')}
 tog.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var open=side.classList.toggle('active');ov.classList.toggle('active',open);tog.classList.toggle('active',open);tog.setAttribute('aria-expanded',String(open))});
 ov.addEventListener('click',close);
 side.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setTimeout(close,100)})});
})})();

/* 20261214m hamburger single-bind + site interlink: new pages had inline onclick AND main.js both toggling (double toggle = never opens). Clone toggle to strip old handlers, bind once; ensure sidebar exists and links all main+new pages. */
;(function(){function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}ready(function(){
 var nav=document.getElementById('navbar'); if(!nav)return;
 var tog=nav.querySelector('.nav-toggle,.hm-btn'); if(!tog)return;
 var fresh=tog.cloneNode(true); fresh.removeAttribute('onclick'); tog.parentNode.replaceChild(fresh,tog); tog=fresh;
 var side=document.querySelector('.sidebar-nav,.hm-nav');
 var ov=document.querySelector('.sidebar-overlay,.hm-overlay');
 var links=[['/','首頁'],['/private-chef.html','到府私廚'],['/services.html','服務項目'],['/chef.html','主廚介紹'],['/chef-team.html','主廚團隊'],['/portfolio.html','服務實例'],['/menu.html','菜單方案'],['/ingredients.html','嚴選食材'],['/areas.html','服務地區'],['/faq.html','Q&A'],['/schedule.html','預約檔期'],['/budget-planning.html','預算規劃'],['/kitchen-venue-check.html','廚房場地'],['/corporate-compliance.html','企業合規'],['/seasonal-table.html','季節餐桌'],['/private-yacht-chef.html','私人遊艇私廚'],['/private-jet-catering.html','私人飛機餐'],['/business-aviation-private-chef.html','商務航空私廚'],['/en/','EN / English'],['/contact.html','預約諮詢']];
 if(!side){side=document.createElement('div');side.className='sidebar-nav';document.body.appendChild(side)}
 if(!ov){ov=document.createElement('div');ov.className='sidebar-overlay';document.body.appendChild(ov)}
 var have={}; side.querySelectorAll('a').forEach(function(a){have[a.getAttribute('href')]=1;have[a.pathname]=1});
 links.forEach(function(x){if(!have[x[0]]&&!have[x[0].replace(/^\//,'')]){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];side.appendChild(a)}});
 function close(){side.classList.remove('active');ov.classList.remove('active');tog.classList.remove('active');tog.setAttribute('aria-expanded','false')}
 tog.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var open=side.classList.toggle('active');ov.classList.toggle('active',open);tog.classList.toggle('active',open);tog.setAttribute('aria-expanded',String(open))});
 ov.addEventListener('click',close);
 side.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setTimeout(close,100)})});
})})();

/* 20261215 LINE prefill detailed sitewide: source page + inquiry fields */
(function(){
  function buildUrl(){
    var title=(document.title||'舒苑飲食文化').trim();
    var src=location.origin+location.pathname;
    var msg=[
      '您好，我想詢問舒苑到府私廚／私廚外燴，請協助確認檔期與報價。',
      '',
      '【來源頁面】'+title,
      '【來源網址】'+src,
      '',
      '我先填以下資料，方便您快速評估：',
      '1. 用餐日期：',
      '2. 用餐時間：中午 12:00／晚餐 18:00／其他：',
      '3. 地點（縣市／行政區）：',
      '4. 人數（大人／小孩）：',
      '5. 宴客形式（家庭聚餐／董事長餐宴／建設公司VIP／品牌活動／企業外燴／生日餐宴／寶寶抓周／尾牙／春酒／節慶／聖誕聚餐／中秋烤肉／其他）：',
      '6. 餐飲形式（中式套餐／西式套餐／中式桌菜／日式料理／Buffet自助餐／烤肉外燴／火鍋私廚／鐵板燒私廚／精緻下午茶／還不確定）：',
      '7. 預算範圍（總預算或每位）：',
      '8. 飲食禁忌／特殊需求（素食、不吃牛、過敏等）：',
      '9. 廚房與場地狀況（有無廚房／電梯／停車／進場時間）：',
      '10. 姓名：',
      '11. 電話：',
      '',
      '謝謝。'
    ].join('\n');
    return 'https://line.me/R/oaMessage/@599cjpvr/?'+encodeURIComponent(msg);
  }
  function apply(){
    var url=buildUrl();
    document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]').forEach(function(a){
      if(a.dataset.linePrefill==='20261215')return;
      a.dataset.linePrefill='20261215';
      var hadOnclick=a.hasAttribute('onclick');
      if(hadOnclick)a.removeAttribute('onclick');
      a.href=url;
      a.setAttribute('aria-label',a.getAttribute('aria-label')||'加入 LINE 諮詢（預填詢問）');
      if(hadOnclick){
        a.addEventListener('click',function(e){
          if(typeof window.gtag_report_conversion_line==='function'){
            e.preventDefault();
            window.gtag_report_conversion_line(url);
          }
        });
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  setTimeout(apply,300);setTimeout(apply,1200);
})();

/* 20261215navfix: mobile hamburger guaranteed visible + single-bind + self-contained styles (does not depend on lux-unify cache) */
;(function(){
 function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}
 ready(function(){
  try{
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
   var links=[['/','首頁'],['/private-chef.html','到府私廚'],['/services.html','服務項目'],['/chef.html','主廚介紹'],['/chef-team.html','主廚團隊'],['/portfolio.html','服務實例'],['/menu.html','菜單方案'],['/ingredients.html','嚴選食材'],['/areas.html','服務地區'],['/faq.html','Q&A'],['/schedule.html','預約檔期'],['/budget-planning.html','預算規劃'],['/kitchen-venue-check.html','廚房場地'],['/corporate-compliance.html','企業合規'],['/seasonal-table.html','季節餐桌'],['/private-yacht-chef.html','私人遊艇私廚'],['/private-jet-catering.html','私人飛機餐'],['/business-aviation-private-chef.html','商務航空私廚'],['/en/','EN / English'],['/contact.html','預約諮詢']];
   if(!side){side=document.createElement('div');side.className='sidebar-nav';document.body.appendChild(side)}
   if(!ov){ov=document.createElement('div');ov.className='sidebar-overlay';document.body.appendChild(ov)}
   var have={};side.querySelectorAll('a').forEach(function(a){have[a.getAttribute('href')]=1;try{have[new URL(a.href).pathname]=1}catch(e){}});
   links.forEach(function(x){if(!have[x[0]]){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];side.appendChild(a)}});
   function close(){side.classList.remove('active');ov.classList.remove('active');tog.classList.remove('active');tog.setAttribute('aria-expanded','false')}
   /* capture-phase single handler wins over older double-bind handlers; stopImmediatePropagation prevents double toggle */
   tog.addEventListener('click',function(e){
     e.preventDefault();e.stopPropagation();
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
