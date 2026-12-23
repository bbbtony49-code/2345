/* GA4 + Google Ads 追蹤：電話 / LINE / 檔期 / 表單
   20261223ads：廣告前補齊
   - 提早載入 gtag（原本等互動或 load 後 6 秒，電話點擊可能來不及送出）
   - 全站統一送 phone_click / line_click / generate_lead 與 Ads 轉換，
     含沒有 inline onclick 的頁面；inline onclick 在 capture 階段移除避免重複計算
   - 帶來源頁、按鈕位置、UTM 與是否有 gclid，方便判讀詢問來源
   追蹤失敗絕不能影響網站使用與 LINE 預填。 */
(function () {
  var GA4_ID = 'G-2P9MZY1F46';
  var ADS_ID = 'AW-11459072287';
  /* 與頁面既有 inline 轉換相同的標籤：共同標籤 + 電話 / LINE 各自標籤 */
  var ADS_LABEL_COMMON = ADS_ID + '/OO6CCLSOzcgcEJ-ijtgq';
  var ADS_LABEL_PHONE = ADS_ID + '/x34qCJy8380cEJ-ijtgq';
  var ADS_LABEL_LINE = ADS_ID + '/5SWLCIKn980cEJ-ijtgq';

  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID);
      window.gtag('config', ADS_ID);
    }

    /* 提早載入 gtag.js：
       有延遲載入器（data-n="shuyuan-lazy"）的頁面，觸發它自己的載入，
       它的 once 旗標保證只載入一次，不會重複 pageview；
       沒有延遲載入器也沒有 gtag script 的頁面，直接補載入。 */
    var hasGtagScript = !!document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (!hasGtagScript) {
      if (document.querySelector('script[data-n="shuyuan-lazy"]')) {
        window.dispatchEvent(new Event('scroll'));
      } else {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
        document.head.appendChild(s);
      }
    }
  } catch (e) { /* 追蹤失敗不能影響網站使用 */ }

  /* 保存進站來源（UTM / gclid），同一次瀏覽後續頁面點擊仍帶得到 */
  var attribution = {};
  try {
    var qs = new URLSearchParams(location.search);
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem('shuyuan_attribution') || '{}'); } catch (e2) {}
    var hasNew = false;
    keys.forEach(function (k) {
      if (qs.get(k)) { stored[k] = qs.get(k).slice(0, 100); hasNew = true; }
    });
    if (qs.get('gclid')) { stored.has_gclid = 'yes'; hasNew = true; }
    if (hasNew && !stored.landing_page) { stored.landing_page = location.pathname; }
    if (hasNew) {
      try { sessionStorage.setItem('shuyuan_attribution', JSON.stringify(stored)); } catch (e3) {}
    }
    attribution = stored;
  } catch (e4) {}

  function send(name, params) {
    try {
      if (typeof window.gtag !== 'function') { return; }
      params = params || {};
      params.send_to = GA4_ID;
      params.transport_type = 'beacon';
      window.gtag('event', name, params);
    } catch (e) {}
  }

  function sendAdsConversion(label) {
    try {
      if (typeof window.gtag !== 'function') { return; }
      window.gtag('event', 'conversion', {
        send_to: [ADS_LABEL_COMMON, label],
        transport_type: 'beacon'
      });
    } catch (e) {}
  }

  function linkLocation(a) {
    try {
      if (a.closest('.floating-btn, .floating-actions, [class*="floating"]')) { return 'floating'; }
      if (a.closest('header, nav, #navbar, .sidebar-nav')) { return 'header'; }
      if (a.closest('footer')) { return 'footer'; }
      if (a.closest('.hero, [class*="hero"]')) { return 'hero'; }
    } catch (e) {}
    return 'body';
  }

  function baseInfo(a, href) {
    var info = {
      page_path: location.pathname,
      source_page: (document.title || '').split(/[｜|]/)[0].replace(/\s+/g, ' ').trim().slice(0, 60),
      click_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
      link_location: linkLocation(a)
    };
    /* click_url 只留網域與路徑，不帶 LINE 預填內文與查詢參數 */
    try {
      var u = new URL(href, location.href);
      info.click_url = (u.protocol === 'tel:') ? 'tel:' : (u.origin + u.pathname).slice(0, 120);
    } catch (e) { info.click_url = href.slice(0, 60); }
    Object.keys(attribution).forEach(function (k) { info[k] = attribution[k]; });
    return info;
  }

  document.addEventListener('click', function (ev) {
    try {
      var t = ev.target;
      if (!t || !t.closest) { return; }
      var a = t.closest('a[href]');
      if (!a) { return; }

      var href = (a.getAttribute('href') || '').trim();
      var lower = href.toLowerCase();
      var host = '';
      try { host = new URL(href, location.href).hostname.toLowerCase(); } catch (e) {}
      var isPhone = lower.indexOf('tel:') === 0;
      var isLine = lower.indexOf('line://') === 0 ||
        host === 'line.me' || host === 'lin.ee' ||
        (host.length > 8 && host.slice(-8) === '.line.me');
      var isSchedule = !isPhone && !isLine && /(^|\/)schedule\.html($|[?#])/.test(lower);

      if (!isPhone && !isLine && !isSchedule) { return; }

      /* 本檔統一送轉換；移除 inline onclick 避免同一點擊算兩次。
         不 preventDefault，電話 / LINE 連結照常開啟。 */
      if (isPhone || isLine) {
        try { a.onclick = null; a.removeAttribute('onclick'); } catch (e2) {}
      }

      var info = baseInfo(a, href);
      if (isPhone) {
        send('phone_click', info);
        var leadPhone = Object.assign({ method: 'phone' }, info);
        send('generate_lead', leadPhone);
        sendAdsConversion(ADS_LABEL_PHONE);
      } else if (isLine) {
        send('line_click', info);
        var leadLine = Object.assign({ method: 'line' }, info);
        send('generate_lead', leadLine);
        sendAdsConversion(ADS_LABEL_LINE);
      } else {
        send('schedule_click', info);
      }
    } catch (e3) { /* 追蹤失敗不能影響網站使用 */ }
  }, true);

  document.addEventListener('submit', function (ev) {
    try {
      var form = ev.target;
      var info = {
        page_path: location.pathname,
        source_page: (document.title || '').split(/[｜|]/)[0].replace(/\s+/g, ' ').trim().slice(0, 60),
        form_id: (form && (form.id || form.getAttribute('name'))) || 'form'
      };
      Object.keys(attribution).forEach(function (k) { info[k] = attribution[k]; });
      send('form_submit', info);
      send('generate_lead', Object.assign({ method: 'form' }, info));
    } catch (e) {}
  }, true);
})();

/* LINE 預填訊息（只在手機上啟用）
   手機點「加入 LINE」時，直接開啟與官方帳號的對話，並預先填好詢問格式與來源頁面。
   電腦版維持原本的加好友 QR 頁。原本的 Google Ads 轉換呼叫會保留。 */
(function () {
  var OA_ID = '@599cjpvr';
  var OLD = 'lin.ee/Tns33CH';

  function isMobile() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  }

  function buildUrl() {
    var title = (document.title || '').split('｜')[0].replace(/\s+/g, ' ').trim().slice(0, 24);
    var lines = [
      '您好，我想詢問到府私廚／外燴（來源：' + (title || '官網') + '）',
      '姓名：',
      '電話：',
      '日期：',
      '用餐時間：',
      '人數：',
      '餐宴形式：',
      '預算：',
      '飲食禁忌：',
      '地址：'
    ];
    return 'https://line.me/R/oaMessage/' + OA_ID + '/?' + encodeURIComponent(lines.join('\n'));
  }

  function init() {
    try {
      /* 20261223: 官方帳號 @599cjpvr 9 欄預填 fallback。
         英文頁由 main.js 英文預填處理；已是正確 oaMessage 的不動。
         只改 href，不設 onclick，避免重複 Ads 轉換與蓋掉 target=_blank。 */
      if (location.pathname.indexOf('/en/') === 0) { return; }
      var url = buildUrl();
      var links = document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]');
      for (var i = 0; i < links.length; i++) {
        var h = links[i].getAttribute('href') || '';
        if (h.indexOf('oaMessage/' + OA_ID) > -1) { continue; }
        links[i].setAttribute('href', url);
        links[i].removeAttribute('onclick');
      }
    } catch (e) { /* 失敗就維持原本的連結 */ }
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
