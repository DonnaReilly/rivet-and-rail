
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

(function(){
 if(document.getElementById('ci-grid')){xfilter({chips:'.xchips [data-f]',items:'.ci',count:'#ci-count',one:'product',many:'products'});
  var m=document.getElementById('xmodal');
  document.querySelectorAll('.dbtn').forEach(function(b){b.addEventListener('click',function(){document.getElementById('xm-t').textContent=b.dataset.t;document.getElementById('xm-d').textContent=b.dataset.d;if(m.showModal)m.showModal();else m.setAttribute('open','')})});
  document.getElementById('xm-x').addEventListener('click',function(){m.close?m.close():m.removeAttribute('open')});
  m.addEventListener('click',function(e){if(e.target===m&&m.close)m.close()});}
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 var A=document.getElementById('lp-art');if(!A)return;
 var B={small:[4,3,20],medium:[6,4,30],large:[8,4,40]},G={oo:['OO gauge',1],n:['N gauge',0.8],o:['O gauge',1.9]};
 var P={oval:'Oval',eight:'Twin loops',terminus:'Terminus & siding',country:'Countryside loop'};
 function val(n){return document.querySelector('[name='+n+']:checked').value}
 function track(plan,x,y,w,h){var s='',sw=7,cx=x+w/2,cy=y+h/2;
  function rr(a,b,c,d,r){return 'M'+(a+r)+' '+b+' H'+(a+c-r)+' A'+r+' '+r+' 0 0 1 '+(a+c)+' '+(b+r)+' V'+(b+d-r)+' A'+r+' '+r+' 0 0 1 '+(a+c-r)+' '+(b+d)+' H'+(a+r)+' A'+r+' '+r+' 0 0 1 '+a+' '+(b+d-r)+' V'+(b+r)+' A'+r+' '+r+' 0 0 1 '+(a+r)+' '+b+' Z'}
  var r=Math.min(w,h)*0.36;
  if(plan==='oval'||plan==='country'){s+='<path d="'+rr(x,y,w,h,r)+'"/>'}
  if(plan==='eight'){var rw=w*0.46;s+='<path d="'+rr(x,y,rw,h,Math.min(rw,h)*0.36)+'"/><path d="'+rr(x+w-rw,y,rw,h,Math.min(rw,h)*0.36)+'"/>'}
  if(plan==='terminus'){s+='<path d="M'+(x)+' '+(y+h*0.7)+' H'+(x+w*0.92)+'"/><path d="M'+(x+w*0.92)+' '+(y+h*0.7)+' C'+(x+w*1.02)+' '+(y+h*0.7)+' '+(x+w*1.02)+' '+(y+h*0.25)+' '+(x+w*0.92)+' '+(y+h*0.25)+' H'+(x+w*0.25)+'"/><path d="M'+(x+w*0.55)+' '+(y+h*0.7)+' Q'+(x+w*0.66)+' '+(y+h*0.7)+' '+(x+w*0.7)+' '+(y+h*0.9)+' H'+(x+w*0.95)+'"/>'}
  return '<g fill="none" stroke="#5A5F66" stroke-width="'+sw+'" stroke-linejoin="round">'+s+'</g><g fill="none" stroke="#F4EFE4" stroke-width="2" stroke-dasharray="3 5" stroke-linejoin="round">'+s+'</g>'}
 function calc(){
  var bk=val('board'),pk=val('plan'),gk=val('gauge'),b=B[bk],g=G[gk];
  var W=400,H=Math.round(W*b[1]/b[0])+0,pad=34;
  var sc=[].slice.call(document.querySelectorAll('[name=sc]:checked'));
  var per=pk==='oval'?[8,8,0]:pk==='eight'?[14,16,2]:pk==='terminus'?[12,6,3]:[10,8,1];
  var unit={oo:[2.2,2.6,24],n:[1.8,2.1,19],o:[5.5,6.2,58]}[gk];
  var area=b[0]*b[1]/24, mult=Math.max(1,area);
  var st=Math.round(per[0]*mult),cv=Math.round(per[1]*mult),pt=per[2];
  var boardP=b[2],trackP=st*unit[0]+cv*unit[1]+pt*unit[2];
  var h='<li><span>'+b[0]+' × '+b[1]+' ft baseboard</span><b>'+d2euro(boardP)+'</b></li><li><span>'+st+' straights</span><b>'+d2euro(st*unit[0])+'</b></li><li><span>'+cv+' curves</span><b>'+d2euro(cv*unit[1])+'</b></li>';
  if(pt)h+='<li><span>'+pt+' point'+(pt>1?'s':'')+'</span><b>'+d2euro(pt*unit[2])+'</b></li>';
  var t=boardP+trackP;sc.forEach(function(x){t+=+x.dataset.p;h+='<li><span>'+x.dataset.n+'</span><b>+'+d2euro(+x.dataset.p)+'</b></li>'});
  document.getElementById('lp-lines').innerHTML=h;document.getElementById('lp-total').textContent=d2euro(t);
  document.getElementById('lp-note').textContent=P[pk]+' · '+g[0]+' · about '+(st+cv)+' track pieces';
  var s='<svg viewBox="0 0 '+W+' '+(H)+'" role="img" aria-label="Scale drawing of a '+b[0]+' by '+b[1]+' ft baseboard with a '+P[pk].toLowerCase()+' track plan">';
  s+='<rect x="3" y="3" width="'+(W-6)+'" height="'+(H-6)+'" rx="8" fill="#C9A36B" stroke="#1F2421" stroke-width="4"/>';
  s+='<rect x="14" y="14" width="'+(W-28)+'" height="'+(H-28)+'" rx="4" fill="#9DBE7E"/>';
  var has=function(k){return sc.some(function(x){return x.value===k})};
  if(has('water'))s+='<path d="M'+(W*0.36)+' '+(H*0.5)+' q 20 -22 44 -6 q 24 18 0 32 q -30 16 -44 -26Z" fill="#5BA8D6" stroke="#2E6F99" stroke-width="3"/>';
  if(has('tunnel')||pk==='country')s+='<path d="M'+(W*0.62)+' '+(H*0.2)+' q '+(W*0.12)+' -'+(H*0.2)+' '+(W*0.26)+' 0 Z" fill="#7D8A62" stroke="#1F2421" stroke-width="3"/><rect x="'+(W*0.72)+'" y="'+(H*0.1)+'" width="26" height="22" rx="12" fill="#3A3A3A"/>';
  s+=track(pk,pad+8,pad+8,W-2*pad-16,H-2*pad-16);
  if(has('station'))s+='<rect x="'+(W*0.38)+'" y="'+(H-pad-30)+'" width="70" height="26" fill="#B3261E" stroke="#1F2421" stroke-width="3"/><path d="M'+(W*0.38-6)+' '+(H-pad-30)+' l 41 -16 l 41 16Z" fill="#5A5F66" stroke="#1F2421" stroke-width="3"/><rect x="'+(W*0.36)+'" y="'+(H-pad-4)+'" width="86" height="8" fill="#D9D3C5" stroke="#1F2421" stroke-width="2"/>';
  if(has('trees')){for(var i=0;i<9;i++){var tx=26+(i*41)%(W-52),ty=(i%2?H-26:26);s+='<circle cx="'+tx+'" cy="'+ty+'" r="11" fill="#2F6B3A" stroke="#1F2421" stroke-width="2"/>'}}
  if(has('signals')){s+='<g stroke="#1F2421" stroke-width="3"><path d="M'+(W*0.2)+' '+(pad+30)+' v -26"/><path d="M'+(W*0.82)+' '+(H-pad-30)+' v -26"/></g><rect x="'+(W*0.2-5)+'" y="'+(pad-6)+'" width="10" height="18" fill="#fff" stroke="#1F2421" stroke-width="2"/><circle cx="'+(W*0.2)+'" cy="'+(pad+2)+'" r="3" fill="#B3261E"/><rect x="'+(W*0.82-5)+'" y="'+(H-pad-66)+'" width="10" height="18" fill="#fff" stroke="#1F2421" stroke-width="2"/><circle cx="'+(W*0.82)+'" cy="'+(H-pad-58)+'" r="3" fill="#3F9A4A"/>'}
  s+='<text x="'+(W/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="13" font-weight="700" font-family="sans-serif" fill="#1F2421">'+b[0]+' ft</text><text x="12" y="'+(H/2)+'" text-anchor="middle" font-size="13" font-weight="700" font-family="sans-serif" fill="#1F2421" transform="rotate(-90 12 '+(H/2)+')">'+b[1]+' ft</text>';
  A.innerHTML=s+'</svg>'}
 document.querySelectorAll('[name=board],[name=plan],[name=gauge],[name=sc]').forEach(function(i){i.addEventListener('change',calc)});calc()
})();