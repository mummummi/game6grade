/* 우리 반 게임 교실 · 3D 기물 아이콘 (Blender 렌더) — 이모지를 3D 그림으로 바꿔 보여줍니다. 글자(textContent)는 그대로 남아 게임 판정에 영향이 없습니다. */
(function(){
  if(window.__E3D)return;window.__E3D=1;
  var LIST=["🐔", "🐄", "🐶", "🐱", "🐰", "🐢", "🦊", "🐹", "🦜", "🐍", "🐸", "🦋", "🐝", "🐛", "🐟", "🐙", "🐉", "🐧", "🦒", "🦁", "🐘", "🐻", "🐼", "🐒", "🦓", "🐯", "🐷", "🦈", "🐌", "🐞", "🦆", "🐿", "🦇", "🐺", "🦖", "🌱", "🌾", "🥬", "🥕", "🍅", "🍓", "🍉", "🥔", "🌽", "🍎", "🥚", "🍄", "🍢", "🍡", "🥫", "🍬", "🍫", "🍰", "🍩", "🍪", "🍕", "🍞", "🥛", "🧃", "🍿", "🍦", "🍖", "🦴", "🍲", "🍣", "🏠", "🏡", "🏰", "🏫", "🏥", "🏪", "🏭", "🏢", "🏗", "🗼", "🏯", "🏛", "⛲", "🛖", "🏬", "🏙", "🏘", "🎢", "🎡", "🎠", "🚗", "🏎", "🚌", "🚂", "🚀", "🚓", "🚕", "🚢", "🚁", "🛸", "🚒", "🚐", "👾", "👻", "🧟", "👹", "🐲", "🦑", "🕷", "🦂", "💀", "🐊", "📦", "🔒", "🔑", "🗝", "🚪", "🔦", "🧸", "🎈", "🎁", "💰", "🪙", "💎", "👑", "🔨", "🔧", "🛠", "🧺", "📚", "📖", "🗺", "🧭", "🎲", "🧩", "⚽", "🎾", "🪵", "🔥", "💧", "⛰", "🌳", "🌲", "🌵", "🪨", "🤖", "🏆", "🛒", "🏝", "🎫", "🎒", "🧪", "🎨", "🏅", "🌿", "🌰", "🥤", "🪑", "🧹", "🌷", "🌻", "🧱", "🏺", "🔮", "🧊", "💵", "🎮", "🏁", "📜", "🗑", "⏰", "🔔", "🃏", "🏮", "🕰", "🛍", "🎯", "🥇", "🥈", "🥉"];
  try{if(localStorage.getItem('e3d-off')==='1')return;}catch(e){}
  var base=(document.currentScript&&document.currentScript.src||'').replace(/e3d\.js.*$/,'')||'';
  var set={};LIST.forEach(function(e){set[e]=1;});
  var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');};
  var alts=LIST.slice().sort(function(a,b){return b.length-a.length;}).map(function(e){return esc(e)+'\\uFE0F?';});
  var RE=new RegExp('('+alts.join('|')+')','g'), TEST=new RegExp(alts.join('|'));
  function code(e){var o=[];for(var c of e){var p=c.codePointAt(0);if(p!==0xfe0f)o.push(p.toString(16));}return o.join('-');}
  var st=document.createElement('style');
  st.textContent='.e3d{display:inline-block;width:1.18em;height:1.18em;vertical-align:-0.22em;background:center/contain no-repeat;pointer-events:none;line-height:1;filter:drop-shadow(0 .04em .05em rgba(0,0,0,.18))}.e3d>span{font-size:0!important;opacity:0}';
  (document.head||document.documentElement).appendChild(st);
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,TITLE:1,NOSCRIPT:1,CANVAS:1,CODE:1,PRE:1};
  function skip(n){for(var p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){if(SKIP[p.nodeName]||p.namespaceURI==='http://www.w3.org/2000/svg'||(p.classList&&(p.classList.contains('e3d')||p.classList.contains('no-e3d')))||p.isContentEditable)return true;}return false;}
  function wrap(tn){
    var s=tn.nodeValue;if(!s||!TEST.test(s)||skip(tn))return;
    var f=document.createDocumentFragment(),last=0,m;RE.lastIndex=0;
    while((m=RE.exec(s))){
      if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));
      var sp=document.createElement('span');sp.className='e3d';sp.style.backgroundImage='url("'+base+'e3d/'+code(m[0])+'.webp")';
      var t=document.createElement('span');t.textContent=m[0];sp.appendChild(t);f.appendChild(sp);last=m.index+m[0].length;
    }
    if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));
    tn.parentNode.replaceChild(f,tn);
  }
  function walk(root){
    if(root.nodeType===3){wrap(root);return;}
    if(root.nodeType!==1&&root.nodeType!==11)return;
    if(root.nodeType===1&&(SKIP[root.nodeName]||root.classList.contains('e3d')))return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),a=[],n;
    while((n=w.nextNode()))if(TEST.test(n.nodeValue))a.push(n);
    a.forEach(wrap);
  }
  var busy=false;
  var mo=new MutationObserver(function(ms){
    if(busy)return;busy=true;
    try{for(var i=0;i<ms.length;i++){var r=ms[i];
      if(r.type==='characterData')wrap(r.target);
      else for(var j=0;j<r.addedNodes.length;j++){var n=r.addedNodes[j];if(n.isConnected)walk(n);}
    }}finally{busy=false;}
  });
  function start(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true});}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
  window.E3D={off:function(){try{localStorage.setItem('e3d-off','1');}catch(e){}location.reload();},on:function(){try{localStorage.removeItem('e3d-off');}catch(e){}location.reload();}};
})();
