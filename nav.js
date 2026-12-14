// Shared navigation: Prev / Dashboard / Next, fixed at the bottom of every chapter, test and practice page.
// When you add or remove a chapter file, update CHAPTERS below.
(function(){
  var CHAPTERS={
    cbse_9:[1,2,3,4,5,6,7,9,10,13,14,15],
    cbse_10:[1,2,3,4,5,6,7,8,9,10,11,12,13,14],
    icse_9:[1,2,3,4,5,6,8,9,11,12,16,17,18,21],
    icse_10:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25]
  };
  // Non-chapter pages that follow the chapters, in dashboard order.
  var EXTRAS={cbse_10:['tests'],icse_10:['tests','practice']};
  var m=location.pathname.match(/(\w+?_\d+)_(ch\d+|tests|practice)\.html$/);
  if(!m) return;
  var key=m[1];
  var pages=(CHAPTERS[key]||[]).map(function(n){return 'ch'+n;}).concat(EXTRAS[key]||[]);
  var i=pages.indexOf(m[2]);
  var prev=i>0?key+'_'+pages[i-1]+'.html':null;
  var next=i>=0&&i<pages.length-1?key+'_'+pages[i+1]+'.html':null;

  var css=document.createElement('style');
  css.textContent=
    '.mba-nav{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;display:flex;gap:6px;'+
    'background:#2D5A3D;padding:6px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.25);font-family:"Segoe UI",system-ui,sans-serif}'+
    '.mba-nav a{font-size:13px;font-weight:700;color:#fff;text-decoration:none;padding:8px 14px;border-radius:9px;'+
    'border:2px solid rgba(255,255,255,.3);white-space:nowrap}'+
    '.mba-nav a:hover{border-color:#fff}'+
    '.mba-nav a.home{background:#C9A84C;border-color:#C9A84C;color:#1A3D28}'+
    '.mba-nav a.off{opacity:.35;pointer-events:none}'+
    '@media print{.mba-nav{display:none}}'+
    'body{padding-bottom:70px}';
  document.head.appendChild(css);

  var nav=document.createElement('nav');
  nav.className='mba-nav';
  nav.setAttribute('aria-label','Chapter navigation');
  nav.innerHTML=
    '<a href="'+(prev||'#')+'" class="'+(prev?'':'off')+'">&larr; Prev</a>'+
    '<a href="dashboard.html" class="home">Dashboard</a>'+
    '<a href="'+(next||'#')+'" class="'+(next?'':'off')+'">Next &rarr;</a>';
  document.body.appendChild(nav);
})();
