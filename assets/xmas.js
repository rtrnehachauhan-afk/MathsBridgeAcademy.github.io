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
  var st=function(n){return 'url(assets/xmas/'+n+'.webp)';};   // original drawn stickers
  var corners='body:before,body:after{content:"";position:fixed;bottom:8px;width:118px;height:118px;z-index:0;pointer-events:none}'+
    'body:before{left:4px;background:'+st('snowman')+' center/contain no-repeat}body:after{right:4px;background:'+st('tree')+' center/contain no-repeat}';
  var css=[
    // nav bar at the foot of tests / practice / chapter pages
    '.mba-nav{border-color:'+RED+'!important}',
    '.mba-nav a,.mba-nav button,.mba-menu a b{color:'+RED+'!important}',
    '.mba-nav .mba-home{background:'+RED+'!important;border-color:'+RED+'!important;color:#fff!important}',
    '.mba-nav:before{content:"";position:absolute;left:-14px;top:-20px;width:36px;height:36px;pointer-events:none;background:'+st('holly')+' center/contain no-repeat}'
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
    '.doc-qp{border-top:4px solid '+RED+'}.doc-ak{border-top:4px solid '+PINE+'}',
    // a sticker on every card, tree + gift on the welcome note
    ['bells','candy','gift','stocking','ginger','bauble','wreath','snowman','star'].map(function(n,k){
      return '.ch-card:nth-child(9n+'+(k+1)+'){--st:'+st(n)+'}';}).join(''),
    '.doc-qp{--st:'+st('gift')+'}.doc-ak{--st:'+st('star')+'}',
    '.ch-card,.doc-card{background-image:var(--st),repeating-linear-gradient(transparent 0 25px,rgba(63,91,73,.09) 25px 26px);background-repeat:no-repeat,repeat;background-position:right 8px top 10px,0 0;background-size:52px,auto}',
    '.ch-num,.ch-name,.doc-title{padding-right:46px}',
    '.welcome{padding-right:190px;background-image:'+st('tree')+','+st('gift')+';background-repeat:no-repeat;background-position:right 12px center,right 104px bottom 6px;background-size:104px,66px}',
    '@media(max-width:600px){.welcome{padding-right:92px;background-size:80px,0;background-position:right 6px center,0 0}}',
    '@media(min-width:1340px){'+corners+'}');
  else if(/\/login(\.html)?$/.test(location.pathname)) css.push(bg,
    '.card{background:'+PAPER+';border-color:'+GOLD+';box-shadow:10px 10px 0 '+RED+',0 20px 50px rgba(107,36,34,.18)}',
    '.card:before{content:'+greet+';background:'+PINE+';letter-spacing:.02em;white-space:nowrap}',
    '.logo-sub,.btn{background:'+RED+'}.btn:hover{background:'+DARK+'}',
    '.logo-tagline,.field label,.back{color:'+RED+'}.field input:focus{border-color:'+RED+'}',
    '.divider{height:52px;margin:-4px auto 8px;background:'+st('holly')+' center/contain no-repeat}',
    '.card:after{content:"";position:absolute;right:-18px;bottom:-26px;width:84px;height:84px;pointer-events:none;background:'+st('poinsettia')+' center/contain no-repeat}',
    '@media(min-width:800px){'+corners+'body:before,body:after{width:180px;height:180px}}');
  else if(document.querySelector('meta[property="og:type"]')) css.push(bg,
    ':root{--g:'+RED+';--g2:'+DARK+';--gold:'+GOLD+';--gold2:#A8743C;--cream:#F3E9D3;--y:'+BLUSH+';--gr:'+SAGE+'}',
    'nav:after{'+lights+';bottom:-5px}',
    '.mentor:after{content:'+greet+';display:block;font-size:.85em;color:'+PINE+'}',
    '.why{background:'+PINE+'}.trust,.study,.portal,.handbox,.gi,.frame,.card{background-color:'+PAPER+'}.card h3,.step h3,.handbox h3,.gi span{color:'+PINE+'}',
    '.si:nth-child(1){background:var(--gr)}.si:nth-child(2),.si:nth-child(3){background:var(--y)}',
    '.rv,.rv:nth-child(3){background:var(--y)}.rv:nth-child(2){background:var(--gr)}',
    '.note:before,.frame:before,.gi:nth-child(odd):before,.card.tape:nth-child(odd):before{background:'+candy+'!important}',
    '.gi:nth-child(even):before,.card.tape:nth-child(even):before,.portal.tape:before{background:'+pine+'!important}',
    '.uline{height:54px;background:'+st('holly')+' center/contain no-repeat}.why .uline{width:54px}',
    '.step{padding-top:52px;background-image:var(--st)!important;background-repeat:no-repeat!important;background-position:center 6px!important;background-size:44px!important}',
    ['bells','gift','candy','star'].map(function(n,k){return '.step:nth-child('+(k+1)+'){--st:'+st(n)+'}';}).join(''));
  // Home page: swap the school stickers and line doodles for Christmas ones
  if(document.querySelector('meta[property="og:type"]')) document.addEventListener('DOMContentLoaded',function(){
    var MAP={plane:['bells'],calculator:['gift',100],todo:['tree',150],ruler:['poinsettia',120],clip:['holly',56],coffee:['snowman',104],compass:['stocking',90],eraser:['candy',96]};
    document.querySelectorAll('img.stk,img.plane').forEach(function(i){
      var m=MAP[(i.getAttribute('src').match(/(\w+)\.webp/)||[])[1]]; if(!m) return;
      i.src='assets/xmas/'+m[0]+'.webp'; if(m[1]) i.style.width=m[1]+'px';
      if(m[0]==='poinsettia') i.style.left=i.style.bottom='-62px';
    });
    ['ginger','bauble','star','','wreath',''].forEach(function(n,k){
      var d=document.querySelectorAll('svg.dz.dt')[k]; if(!n||!d) return;
      d.innerHTML='<image href="assets/xmas/'+n+'.webp" width="100" height="100"/>'; d.setAttribute('viewBox','0 0 100 100');
      d.style.width='76px'; d.style.opacity=1; d.style.rotate='8deg';
    });
  });
  // Chapter pages: headers and concept titles only (questions and solutions stay plain); screen only, so PDFs print clean
  else if(/_ch\d+\.html$/.test(location.pathname)){
    var trio=st('tree')+','+st('snowman')+','+st('gift');
    css.push('@media screen{',
    '.site-header,header.top{position:relative}.topbar:after,.site-header:after,header.top:after{'+lights+';bottom:-6px}',
    '.chapter-header{background:'+trio+';background-repeat:no-repeat;background-size:112px,96px,76px;background-position:right 4px top,right 112px top 12px,right 206px top 30px}',
    '.chapter-title,.chapter-subtitle{padding-right:290px}',
    'header.top{background-image:'+trio+';background-repeat:no-repeat;background-size:92px,80px,64px;background-position:right 12px bottom 8px,right 104px bottom 8px,right 186px bottom 8px}',
    '.hero{background-image:'+st('tree')+','+st('gift')+';background-repeat:no-repeat;background-size:88px,58px;background-position:right 10px top 8px,right 96px top 34px}',
    '.concept-title:after,.section-heading:after{content:"";display:inline-block;width:30px;height:30px;margin:-6px 0 -6px 8px;vertical-align:middle;flex:none;background:'+st('holly')+' center/contain no-repeat}',
    ['bells','candy','gift','star','bauble','poinsettia'].map(function(n,k){
      return '.concept-card:nth-child(6n+'+(k+1)+') .concept-title:after{background-image:'+st(n)+'}';}).join(''),
    '#pageTitle:after{content:"";display:block;height:64px;margin-top:6px;background:'+trio+';background-repeat:no-repeat;background-size:64px;background-position:0 0,66px 0,132px 0}',
    '}@media screen and (max-width:700px){',
    '.chapter-header{background-size:78px,0,0;background-position:right -4px top -6px,0 0,0 0}.chapter-title,.chapter-subtitle{padding-right:76px}',
    'header.top{padding-bottom:84px;background-size:72px,64px,52px;background-position:right 8px bottom 8px,right 80px bottom 8px,right 146px bottom 8px}',
    '.hero{background-size:62px,0;background-position:right 4px top 4px,0 0}.h-lbl,.h-title,.h-sub{padding-right:44px}}');
  }
  var s=document.createElement('style'); s.id='xmas-theme'; s.textContent=css.join('\n');
  document.head.appendChild(s);
  var t=document.querySelector('meta[name="theme-color"]'); if(t) t.content=RED;
})();
