(function(){
  // ====== DATOS PARA COMPLETAR ======
  var CONTACTOS = {marcos:'5493865305731', eluney:'5493865240251'};   // 549 + código de área + número
  var ALIAS    = '';      // alias para regalos; si queda vacío, la sección se oculta
  // ==================================
  var $=function(s){return document.querySelector(s)};
  var splash=$('#splash'),started=false,done=false;
  function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},2200)}

  // brillos
  var hero=$('#inicio');
  for(var i=0;i<14;i++){var s=document.createElement('i');s.className='sp';s.style.setProperty('--c',['#f3dc9a','#d5d9e2','#ee9ec0'][i%3]);
    s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:'+(-Math.random()*3)+'s;animation-duration:'+(2+Math.random()*3)+'s';hero.appendChild(s)}

  // revelado al hacer scroll
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
  function reveals(){document.querySelectorAll('.rv').forEach(function(e,i){
    if(hero.contains(e)){setTimeout(function(){e.classList.add('in')},200+i*220)}else if(io){io.observe(e)}else e.classList.add('in')})}

  // música de fondo
  var bgm=$('#bgm'),mus=$('#mus'),musOn=false;bgm.volume=.7;
  function setMus(on){musOn=on;mus.classList.toggle('on',on);mus.setAttribute('aria-label',on?'Silenciar música':'Activar música');
    if(on){var p=bgm.play();if(p&&p.catch)p.catch(function(){musOn=false;mus.classList.remove('on')})}else bgm.pause()}
  mus.addEventListener('click',function(e){e.stopPropagation();setMus(!musOn)});
  document.addEventListener('visibilitychange',function(){if(document.hidden){bgm.pause()}else if(musOn){var p=bgm.play();if(p&&p.catch)p.catch(function(){})}});
  // apertura del sobre
  function finish(){if(done)return;done=true;document.body.classList.add('ready');splash.classList.add('out');document.body.classList.remove('locked');reveals();window.scrollTo(0,0)}
  function open(){
    if(started){finish();return}
    started=true;setMus(true);splash.classList.add('open');
    setTimeout(function(){splash.classList.add('go')},2000);
    setTimeout(finish,2600);
  }
  splash.addEventListener('click',open);
  $('#seal').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});

  // cuenta regresiva (viernes 15/01/2027 22:30, hora Argentina)
  var target=new Date('2027-01-15T22:30:00-03:00').getTime();
  function tick(){var t=Math.max(0,Math.floor((target-Date.now())/1000));
    $('#d').textContent=Math.floor(t/86400);$('#h').textContent=Math.floor(t%86400/3600);
    $('#mi').textContent=Math.floor(t%3600/60);$('#s').textContent=t%60}
  tick();setInterval(tick,1000);

  // calendario enero 2027 (empieza viernes; semana desde lunes)
  var cal=$('#cal'),html='';
  'LMXJVSD'.split('').forEach(function(l){html+='<div class="d h">'+l+'</div>'});
  for(var b=0;b<4;b++)html+='<div class="d"></div>';
  for(var d=1;d<=31;d++)html+=d===15?'<div class="d me"><span>15</span></div>':'<div class="d">'+d+'</div>';
  cal.innerHTML=html;

  // enlaces
  var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Rancho Toloza, Villa Quintero, Tucumán');
  $('#mapa').href=maps;$('#como').href=maps;
  $('#agenda').href='https://www.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('XV de Eluney · Baile de máscaras')+
    '&dates=20270116T013000Z/20270116T053000Z&details='+encodeURIComponent('¡Te espero para celebrar mis 15 años! Antifaz obligatorio.')+
    '&location='+encodeURIComponent('Rancho Toloza, Villa Quintero')+'&sf=true&output=xml';

  // copiar alias de pago (solo existe en /adultos y /jovenes)
  var cpb=$('#copyp');if(cpb)cpb.addEventListener('click',function(){var a='15.eluney.cumple';
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(a).then(function(){toast('Alias copiado')},function(){toast(a)})}else toast(a)});
  // regalos
  if(ALIAS){$('#regalos').hidden=false;$('#alias').textContent=ALIAS;
    $('#copy').addEventListener('click',function(){
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(ALIAS).then(function(){toast('Alias copiado')},function(){toast(ALIAS)})}else toast(ALIAS)})}


  // carrusel
  var trk=$('#trk'),sl=trk.children,dots=$('#dots'),cur=0,pause=0;
  for(var k=0;k<sl.length;k++){(function(k){var d=document.createElement('i');d.addEventListener('click',function(){go(k,true)});dots.appendChild(d)})(k)}
  function mark(){cur=Math.round(trk.scrollLeft/trk.clientWidth);for(var k=0;k<dots.children.length;k++)dots.children[k].classList.toggle('on',k===cur)}
  function go(k,user){if(user)pause=Date.now()+9000;k=(k+sl.length)%sl.length;trk.scrollTo({left:k*trk.clientWidth,behavior:'smooth'})}
  trk.addEventListener('scroll',function(){window.requestAnimationFrame(mark)},{passive:true});
  trk.addEventListener('pointerdown',function(){pause=Date.now()+9000});
  document.querySelector('.nv.p').addEventListener('click',function(){go(cur-1,true)});
  document.querySelector('.nv.n').addEventListener('click',function(){go(cur+1,true)});
  mark();
  if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){if(!document.hidden&&Date.now()>pause&&done)go(cur+1)},4200);

  // confirmación por WhatsApp (dos contactos)
  document.querySelectorAll('#f [data-who]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var inp=$('#n'),n=inp.value.trim();
      if(!n){inp.focus();toast('Escribí tu nombre para confirmar');return}
      var t='¡Hola! Soy '+n+' y confirmo mi asistencia a los 15 años de Eluney el viernes 15 de enero ('+(window.INV&&window.INV.tipoTexto||'invitado')+'). ¡Nos vemos en el baile de máscaras!';
      window.open('https://wa.me/'+CONTACTOS[btn.getAttribute('data-who')]+'?text='+encodeURIComponent(t),'_blank','noopener');
      toast('¡Gracias por confirmar!');
    });
  });
})();
