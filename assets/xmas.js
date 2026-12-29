// TEMPORARY Christmas / New Year colours over the journal theme.
// Switches itself off at 00:00 IST on 3 January 2027. After that this file and its <script> lines can be deleted.
(function(){
  if(Date.now()>=Date.parse('2027-01-03T00:00:00+05:30')||document.getElementById('xmas-theme')) return;
  var RED='#8F3230', DARK='#6B2422', PINE='#3F5B49', GOLD='#E3BE86', PAPER='#FEF8E7', BLUSH='#F6DFCF', SAGE='#DFE5D3';
  var flake="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke-linecap='round' stroke-width='1.6'%3E%3Cpath stroke='%238F3230' stroke-opacity='.17' d='M30 16v28M18 23l24 14M18 37l24-14'/%3E%3Cpath stroke='%233F5B49' stroke-opacity='.17' d='M90 78v24M80 84l20 12M80 96l20-12'/%3E%3C/svg%3E\") 0 0/120px 120px";
  var candy='repeating-linear-gradient(45deg,rgba(143,50,48,.88) 0 7px,rgba(254,248,231,.95) 7px 14px)';
  var pine='repeating-linear-gradient(45deg,rgba(63,91,73,.88) 0 7px,rgba(254,248,231,.95) 7px 14px)';
  var bulb=function(c,x){return 'radial-gradient(circle,'+c+' 3.5px,transparent 4.2px) '+x+'px 0/84px 10px repeat-x';};
  var lights='content:"";position:absolute;left:0;right:0;height:10px;pointer-events:none;background:'+
    [bulb('#C4574F',0),bulb('#D7AB71',28),bulb('#7F9A72',56)].join(',');
  var greet='"Merry Christmas & Happy New Year 2027"';
  var css=[
    // nav bar at the foot of tests / practice / chapter pages
    '.mba-nav{border-color:'+RED+'!important}',
    '.mba-nav a,.mba-nav button,.mba-menu a b{color:'+RED+'!important}',
    '.mba-nav .mba-home{background:'+RED+'!important;border-color:'+RED+'!important;color:#fff!important}'
  ];
  var bg='body{background:#F3E9D3 '+flake+'}';
  if(document.querySelector('link[href*="journal-portal"]')) css.push(bg,
    '.topbar{position:relative;background:'+RED+';box-shadow:5px 5px 0 '+GOLD+'}.ch-card,.doc-card{background-color:'+PAPER+'}.topbar:after{'+lights+';bottom:-5px}',
    '.welcome:before,.ch-card:before,.doc-card:before{background:'+candy+'}',
    '.ch-card:nth-child(even):before,.doc-card:nth-child(even):before{background:'+pine+'}',
    '.welcome{background:'+BLUSH+'}.welcome-name,.sec-head{color:'+RED+'}',
    '.welcome:after{content:'+greet+';display:block;margin-top:6px;font:700 16px Kalam,cursive;color:'+PINE+'}',
    '.ch-name,.ch-card.locked .ch-name,.doc-title{color:'+PINE+'}.ch-num{color:'+RED+'}',
    '.ch-btn,.tab,.ttab{border-color:'+RED+';color:'+RED+'}',
    '.ch-btn:hover,.tab.active,.ttab.active{background:'+RED+';border-color:'+RED+';color:#fff}',
    '.ch-btn.t{border-color:'+PINE+';color:'+PINE+'}.ch-btn.t:hover,.ch-btn.t.on{background:'+PINE+';color:#fff}',
    '.doc-qp{border-top:4px solid '+RED+'}.doc-ak{border-top:4px solid '+PINE+'}');
  else if(/\/login(\.html)?$/.test(location.pathname)) css.push(bg,
    '.card{background:'+PAPER+';border-color:'+GOLD+';box-shadow:10px 10px 0 '+RED+',0 20px 50px rgba(107,36,34,.18)}',
    '.card:before{content:'+greet+';background:'+PINE+';letter-spacing:.02em;white-space:nowrap}',
    '.logo-sub,.btn{background:'+RED+'}.btn:hover{background:'+DARK+'}',
    '.logo-tagline,.field label,.back{color:'+RED+'}.field input:focus{border-color:'+RED+'}');
  else if(document.querySelector('meta[property="og:type"]')) css.push(bg,
    ':root{--g:'+RED+';--g2:'+DARK+';--gold:'+GOLD+';--gold2:#A8743C;--cream:#F3E9D3;--y:'+BLUSH+';--gr:'+SAGE+'}',
    'nav:after{'+lights+';bottom:-5px}',
    '.mentor:after{content:'+greet+';display:block;font-size:.85em;color:'+PINE+'}',
    '.why{background:'+PINE+'}.trust,.study,.portal,.handbox,.gi,.frame,.card{background-color:'+PAPER+'}.card h3,.step h3,.handbox h3,.gi span{color:'+PINE+'}',
    '.si:nth-child(1){background:var(--gr)}.si:nth-child(2),.si:nth-child(3){background:var(--y)}',
    '.rv,.rv:nth-child(3){background:var(--y)}.rv:nth-child(2){background:var(--gr)}',
    '.note:before,.frame:before,.gi:nth-child(odd):before,.card.tape:nth-child(odd):before{background:'+candy+'!important}',
    '.gi:nth-child(even):before,.card.tape:nth-child(even):before,.portal.tape:before{background:'+pine+'!important}');
  var s=document.createElement('style'); s.id='xmas-theme'; s.textContent=css.join('\n');
  document.head.appendChild(s);
  var t=document.querySelector('meta[name="theme-color"]'); if(t) t.content=RED;
})();
