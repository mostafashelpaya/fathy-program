/* Console decoration: week rail, day numbers, Arabic names, counts, session card.
   Presentation only. Reads the page it is on; never touches storage, keys or sending. */
(function () {
  'use strict';
  var DAYS = [
    { n: 1, en: 'Push', ar: 'دفع', c: '7 ex' },
    { n: 2, en: 'Pull', ar: 'سحب', c: '7 ex' },
    { n: 3, en: 'Legs + Abs', ar: 'أرجل + بطن', c: '7 ex' },
    { n: 4, en: 'Upper', ar: 'علوي', c: '7 ex' },
    { n: 5, en: 'Lower', ar: 'سفلي', c: '7 ex' }
  ];
  function el(tag, cls, text) {
    var x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text != null) x.textContent = text;
    return x;
  }
  function ar(x, text) { x.lang = 'ar'; x.dir = 'rtl'; if (text != null) x.textContent = text; return x; }
  function build() {
    var nav = document.querySelector('#root .file-nav');
    if (!nav) return;
    if (nav.dataset.railBuilt === '1' && nav.querySelector('.sess')) return;
    nav.dataset.railBuilt = '1';
    var head = el('p', 'rail-head');
    head.appendChild(el('span', null, 'This week'));
    head.appendChild(ar(el('span', 'rail-head-ar'), 'الأسبوع'));
    nav.insertBefore(head, nav.firstChild);
    [].slice.call(nav.querySelectorAll('a')).forEach(function (a) {
      if (a.dataset.railDay) return;
      var m = /^(\d)\s+(.+)$/.exec((a.textContent || '').trim());
      if (!m) { a.classList.add('rail-plain'); return; }
      var d = DAYS[+m[1] - 1];
      if (!d) return;
      a.dataset.railDay = String(d.n);
      while (a.firstChild) a.removeChild(a.firstChild);
      a.appendChild(el('b', 'rn', '0' + d.n));
      var mid = el('span', 'rmid');
      mid.appendChild(el('span', 'ren', d.en));
      mid.appendChild(ar(el('span', 'rar'), d.ar));
      a.appendChild(mid);
      a.appendChild(el('span', 'rc', d.c));
    });
    if (!nav.querySelector('.sess')) {
      var card = el('div', 'sess');
      card.appendChild(el('p', 'sess-h', 'Sessions'));
      [['Working sets', '101'], ['Length', '60–80 min'], ['Deload', 'Off']].forEach(function (r) {
        var row = el('div', 'sess-row');
        row.appendChild(el('span', null, r[0]));
        row.appendChild(el('b', null, r[1]));
        card.appendChild(row);
      });
      nav.appendChild(card);
    }
  }
  var root = document.getElementById('root');
  if (root) new MutationObserver(function () { build(); }).observe(root, { childList: true, subtree: true });
  addEventListener('hashchange', function () { setTimeout(build, 60); });
  build();
})();

/* The share notice sits in <body> under the fixed app. Report its real height so
   the app can start below it. Presentation only: no storage, no keys, no sending. */
(function () {
  'use strict';
  function measure() {
    var n = document.querySelector('.ms-personal');
    var h = n ? Math.ceil(n.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--ms-nh', h + 'px');
  }
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  setTimeout(measure, 300);
  setTimeout(measure, 1200);
})();

/* two-digit numbers, the same counter the other two use */
(function(){
  function pad(){[].forEach.call(document.querySelectorAll('.fathy-num'),function(n){
    var t=(n.textContent||'').trim();
    if(/^[0-9]$/.test(t)) n.textContent='0'+t;
  });}
  if(document.readyState!=='loading') pad(); else document.addEventListener('DOMContentLoaded',pad);
  var r=document.getElementById('root');
  if(r) new MutationObserver(pad).observe(r,{childList:true,subtree:true});
  setTimeout(pad,400); setTimeout(pad,1200);
})();
/* sets / reps / rest: the same three tiles the other two pages use */
(function(){
  function wrapPair(dl,nodes){
    if(nodes.length<2) return;
    var d=document.createElement('div'); d.className='tile';
    dl.insertBefore(d,nodes[0]);
    nodes.forEach(function(n){d.appendChild(n);});
  }
  function tile(){
    [].forEach.call(document.querySelectorAll('#root dl.fathy-facts'),function(dl){
      if(dl.dataset.tiled==='1') return;
      var kids=[].slice.call(dl.children);
      if(!kids.length||kids[0].tagName!=='DT') return;
      var pair=[];
      kids.forEach(function(k){
        if(k.tagName==='DT'){ if(pair.length) wrapPair(dl,pair); pair=[k]; }
        else pair.push(k);
      });
      if(pair.length) wrapPair(dl,pair);
      dl.dataset.tiled='1';
    });
  }
  if(document.readyState!=='loading') tile(); else document.addEventListener('DOMContentLoaded',tile);
  var r=document.getElementById('root');
  if(r) new MutationObserver(tile).observe(r,{childList:true,subtree:true});
  setTimeout(tile,500);
})();
