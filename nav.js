// Shared navigation for every chapter, test and practice page:
// Prev / Dashboard / chapter list / Next bar, plus a back-to-top button.
// The chapter list is read from dashboard.html (only files that exist), so new chapters join
// Prev / Next on their own. CHAPTERS below is only a fallback shown until that loads.
// Chapter names are read from dashboard.html, so they never need typing here.
(function(){
  var CHAPTERS={
    cbse_9:[1,2,3,4,5,6,7,8,9,10,13,14,15],
    cbse_10:[1,2,3,4,5,6,7,8,9,10,11,12,13,14],
    icse_9:[1,2,3,4,5,6,8,9,11,12,15,16,17,18,21],
    icse_10:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]
  };
  // Non-chapter pages that follow the chapters, in dashboard order.
  var EXTRAS={cbse_9:['tests'],cbse_10:['tests','practice'],icse_10:['tests','practice']};
  var SHORT={tests:'Tests',practice:'Practice'};

  var m=location.pathname.match(/(\w+?_\d+)_(ch\d+|tests|practice)\.html$/);
  if(!m) return;
  var key=m[1];
  var pages=(CHAPTERS[key]||[]).map(function(n){return 'ch'+n;}).concat(EXTRAS[key]||[]);
  var i, prev, next;
  function locate(){ i=pages.indexOf(m[2]); prev=i>0?pages[i-1]:null; next=i>=0&&i<pages.length-1?pages[i+1]:null; }
  locate();
  function file(p){return key+'_'+p+'.html';}
  function shortName(p){return SHORT[p]||'Ch '+p.slice(2);}

  var css=document.createElement('style');
  css.textContent=[
    '.mba-nav{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:90;display:flex;align-items:center;gap:4px;',
    'max-width:calc(100vw - 20px);background:rgba(255,253,248,.96);border:1px solid #E2D9C6;padding:5px;border-radius:14px;',
    'box-shadow:0 4px 16px rgba(34,32,27,.10);font-family:"Segoe UI",system-ui,sans-serif;transition:transform .25s ease,opacity .25s ease}',
    '.mba-nav.mba-hide{transform:translate(-50%,calc(100% + 20px));opacity:0}',
    '.mba-nav a,.mba-nav button{font:500 13px/1 "Segoe UI",system-ui,sans-serif;color:#2D5A3D;text-decoration:none;background:none;',
    'border:0;padding:9px 12px;border-radius:9px;white-space:nowrap;cursor:pointer;display:flex;align-items:center;gap:4px;min-width:0}',
    '.mba-nav a:hover,.mba-nav button:hover{background:#F5F0E8}',
    '.mba-nav .mba-t{overflow:hidden;text-overflow:ellipsis;max-width:170px;color:#6E6A5E}',
    '.mba-nav .mba-home{background:#FFF8E6;border:1px solid #EADBB0;color:#1A3D28}',
    '.mba-nav .mba-home:hover{background:#FCF0D2}',
    '.mba-nav .mba-list{padding:9px 8px;color:#8A7A4A}',
    '.mba-nav .mba-off{opacity:.35;pointer-events:none}',
    '.mba-menu{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);width:min(320px,calc(100vw - 24px));',
    'max-height:min(60vh,420px);overflow:auto;background:#FFFDF8;border:1px solid #E2D9C6;border-radius:12px;padding:6px;',
    'box-shadow:0 8px 24px rgba(34,32,27,.14)}',
    '.mba-menu[hidden]{display:none}',
    '.mba-menu a{display:flex;gap:8px;padding:9px 10px;border-radius:8px;white-space:normal;line-height:1.3}',
    '.mba-menu a b{font-weight:600;color:#1A3D28;flex:0 0 auto}',
    '.mba-menu a span{color:#6E6A5E}',
    '.mba-menu a.mba-cur{background:#F5F0E8;box-shadow:inset 3px 0 0 #C9A84C}',
    '.mba-top{position:fixed;right:14px;bottom:72px;z-index:90;width:40px;height:40px;border-radius:50%;background:rgba(255,253,248,.96);',
    'border:1px solid #E2D9C6;color:#2D5A3D;font:500 18px/1 "Segoe UI",system-ui,sans-serif;cursor:pointer;',
    'box-shadow:0 4px 14px rgba(34,32,27,.10);opacity:0;pointer-events:none;transition:opacity .25s ease}',
    '.mba-top.mba-show{opacity:1;pointer-events:auto}',
    '.mba-top:hover{background:#F5F0E8}',
    '@media (max-width:600px){.mba-nav .mba-t{display:none}}',
    '@media (prefers-reduced-motion:reduce){.mba-nav,.mba-top{transition:none}}',
    /* Question figures (scanned pictures + drawn figures, never graphs): cap the height so question + figure + buttons fit on one screen */
    '.q-fig img,.qfigure img,.q-fig svg[data-mbafig=f],.qfigure svg[data-mbafig=f]{max-height:min(300px,45vh);width:auto!important;max-width:100%;height:auto}',
    '@media print{.mba-nav,.mba-top{display:none!important}}',
    /* iOS auto-zooms into inputs under 16px and the page stays zoomed in */
    '@media(max-width:768px){input[type=search],input[type=text],select,textarea{font-size:16px!important}}',
    'body{padding-bottom:72px}'
  ].join('');
  document.head.appendChild(css);
  var xm=document.createElement('script'); xm.src='assets/xmas.js'; document.head.appendChild(xm); // temporary Christmas colours, delete after 3 Jan 2027

  function link(p,dir){
    if(!p) return '<a href="#" class="mba-off" aria-disabled="true">'+(dir<0?'&larr; Prev':'Next &rarr;')+'</a>';
    var n='<span class="mba-n">'+shortName(p)+'</span><span class="mba-t" data-p="'+p+'"></span>';
    return '<a href="'+file(p)+'" data-p="'+p+'">'+(dir<0?'&larr; '+n:n+' &rarr;')+'</a>';
  }
  var nav=document.createElement('nav');
  nav.className='mba-nav';
  nav.setAttribute('aria-label','Chapter navigation');
  nav.innerHTML=link(prev,-1)+
    '<a href="dashboard.html" class="mba-home">Dashboard</a>'+
    '<button type="button" class="mba-list" aria-haspopup="true" aria-expanded="false" title="All chapters">&#9662;</button>'+
    link(next,1)+
    '<div class="mba-menu" role="menu" hidden></div>';
  document.body.appendChild(nav);

  // 3. Chapter list
  var menu=nav.querySelector('.mba-menu'), btn=nav.querySelector('.mba-list');
  function buildMenu(names){
    menu.innerHTML=pages.map(function(p,j){
      var nm=names&&names[file(p)];
      return '<a role="menuitem" href="'+file(p)+'"'+(j===i?' class="mba-cur" aria-current="page"':'')+'><b>'+shortName(p)+'</b>'+
        (nm?'<span>'+nm.replace(/</g,'&lt;')+'</span>':'')+'</a>';
    }).join('');
  }
  buildMenu(null);
  function setMenu(open){
    menu.hidden=!open; btn.setAttribute('aria-expanded',open);
    if(open){ var c=menu.querySelector('.mba-cur'); if(c) c.scrollIntoView({block:'nearest'}); }
  }
  btn.addEventListener('click',function(e){e.stopPropagation();setMenu(menu.hidden);});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))setMenu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});

  // 1. Chapter names on Prev / Next (and in the list), from dashboard.html
  var lastNames=null;
  function applyNames(names){
    lastNames=names;
    nav.querySelectorAll('.mba-t').forEach(function(el){
      var p=el.getAttribute('data-p'), nm=names[file(p)]; if(nm&&!SHORT[p]){el.textContent=' '+nm;el.parentNode.title=nm;}
    });
    buildMenu(names);
  }
  // Page list from the dashboard: this grade's entries, in dashboard order, keeping files that exist
  function setPages(list){
    if(list.join()===pages.join()) return;
    pages=list; locate();
    nav.children[0].outerHTML=link(prev,-1);
    nav.children[3].outerHTML=link(next,1);
    if(lastNames) applyNames(lastNames); else buildMenu(null);
  }
  function discover(names){
    var ck='mba_pages_'+key, cand=Object.keys(names).filter(function(f){
      return f.indexOf(key+'_')===0&&/_(ch\d+|tests|practice)\.html$/.test(f);
    }).map(function(f){return f.slice(key.length+1,-5);});
    if(cand.indexOf(m[2])<0) return;
    var c=null; try{c=sessionStorage.getItem(ck);}catch(e){}
    if(c){ setPages(JSON.parse(c)); return; }
    Promise.all(cand.map(function(p){
      return p===m[2]?true:fetch(file(p),{method:'HEAD'}).then(function(r){return r.ok;}).catch(function(){return false;});
    })).then(function(ok){
      var list=cand.filter(function(p,j){return ok[j];});
      try{sessionStorage.setItem(ck,JSON.stringify(list));}catch(e){}
      setPages(list);
    });
  }
  try{
    var cached=sessionStorage.getItem('mba_names');
    if(cached){ applyNames(JSON.parse(cached)); discover(JSON.parse(cached)); }
    else fetch('dashboard.html').then(function(r){return r.text();}).then(function(t){
      var names={}, re=/name:"([^"]+)"[^}]*?file:"([^"]+)"/g, r;
      while((r=re.exec(t))) names[r[2]]=r[1].trim();
      try{sessionStorage.setItem('mba_names',JSON.stringify(names));}catch(e){}
      applyNames(names); discover(names);
    }).catch(function(){});
  }catch(e){}

  // 2. Back to top (pages that already have their own keep it, lifted above the bar)
  var own=document.getElementById('jumptop');
  var top=null;
  if(own){ own.style.bottom='72px'; }
  else{
    top=document.createElement('button');
    top.type='button'; top.className='mba-top'; top.title='Back to top'; top.setAttribute('aria-label','Back to top');
    top.innerHTML='&uarr;';
    top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    document.body.appendChild(top);
  }

  // 4. Hide the bar while scrolling down; show it again when scrolling stops, on scroll up, or near the top/bottom
  var lastY=window.scrollY, idle=null;
  window.addEventListener('scroll',function(){
    var y=window.scrollY, nearEnd=y+window.innerHeight>=document.documentElement.scrollHeight-80;
    var hide=y>lastY+4&&y>200&&!nearEnd&&menu.hidden;
    if(hide) nav.classList.add('mba-hide');
    else if(y<lastY-4||y<=200||nearEnd) nav.classList.remove('mba-hide');
    if(top) top.classList.toggle('mba-show',y>600);
    lastY=y;
    clearTimeout(idle);
    idle=setTimeout(function(){nav.classList.remove('mba-hide');},500);
  },{passive:true});

  // 5. While a solution is on screen and its figure has scrolled away, pin a copy of the figure (phones: top; PC: top-right)
  {
    var fs=document.createElement('style');
    fs.textContent='.mba-fig{position:fixed;top:6px;left:8px;right:8px;z-index:85;background:#FFFDF8;border:1px solid #E2D9C6;border-radius:12px;box-shadow:0 3px 12px rgba(60,45,20,.18);padding:4px 30px 4px 6px;text-align:center}'+
      '.mba-fig[hidden]{display:none}.mba-fig svg,.mba-fig img{max-width:100%;max-height:26vh;width:auto;height:auto}'+
      '.mba-fig button{position:absolute;top:2px;right:2px;border:0;background:#F3EAD6;color:#6B5A3A;border-radius:8px;font:600 13px system-ui,sans-serif;padding:4px 7px}'+
      '.mba-fig.mba-min{left:auto;padding:0}.mba-fig.mba-min .mba-figbox{display:none}.mba-fig.mba-min button{position:static}'+
      '@media(min-width:769px){.mba-fig{left:auto;right:16px;top:16px;width:min(380px,32vw)}.mba-fig svg,.mba-fig img{max-height:45vh}}'+
      '@media print{.mba-fig{display:none!important}}';
    document.head.appendChild(fs);
    var dock=document.createElement('div'); dock.className='mba-fig'; dock.hidden=true;
    dock.innerHTML='<div class="mba-figbox"></div><button type="button" aria-label="Hide or show figure"></button>';
    document.body.appendChild(dock);
    var box=dock.firstChild, tog=dock.lastChild, shown=null;
    function setMin(m){dock.classList.toggle('mba-min',m);tog.textContent=m?'Figure \u25BE':'\u2715';try{sessionStorage.setItem('mba_figmin',m?'1':'');}catch(e){}}
    setMin(!!sessionStorage.getItem('mba_figmin'));
    tog.addEventListener('click',function(){setMin(!dock.classList.contains('mba-min'));});
    function figFor(panel){
      for(var a=panel.parentElement,i=0;a&&a!==document.body&&i<4;a=a.parentElement,i++){
        var svgs=a.querySelectorAll('svg,img');
        for(var j=0;j<svgs.length;j++){var g=svgs[j];
          if(panel.contains(g)||g.closest('.katex'))continue;
          if(g.getBoundingClientRect().width>=60)return g;}
      }
      return null;
    }
    // Drawn figures get capped; graphs (many grid lines or number labels) keep full size
    function markFigs(){
      var gs=document.querySelectorAll('.q-fig svg:not([data-mbafig]),.qfigure svg:not([data-mbafig])');
      for(var i=0;i<gs.length;i++){var g=gs[i],n=0,t=g.querySelectorAll('text');
        for(var j=0;j<t.length;j++)if(/^-?\d+$/.test(t[j].textContent.trim()))n++;
        g.setAttribute('data-mbafig',(g.querySelectorAll('line').length>=12||n>=4)?'g':'f');}
    }
    markFigs();
    var pend=false;
    function check(){
      pend=false; markFigs();
      var mid=window.innerHeight/2, fig=null, ps=document.querySelectorAll('.solution-panel');
      for(var i=0;i<ps.length;i++){var r=ps[i].getBoundingClientRect();
        if(r.height&&r.top<mid&&r.bottom>window.innerHeight*0.42){var g=figFor(ps[i]);if(g&&g.getBoundingClientRect().bottom<40){fig=g;break;}}}
      if(fig!==shown){shown=fig;box.innerHTML='';if(fig)box.appendChild(fig.cloneNode(true));}
      dock.hidden=!fig;
    }
    window.addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(check);}},{passive:true});
    document.addEventListener('click',function(){setTimeout(check,50);});
  }
})();
