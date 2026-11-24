(() => {
  const deck=document.getElementById('deck'), slides=[...deck.children];
  const prev=document.getElementById('deck-prev'),next=document.getElementById('deck-next'),play=document.getElementById('deck-play'),status=document.getElementById('deck-status');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,playing=false,timer,settle;
  function schedule(){clearTimeout(timer);if(playing&&!document.hidden)timer=setTimeout(()=>go((index+1)%slides.length),8000);}
  function update(){prev.disabled=index===0;next.disabled=index===slides.length-1;status.textContent=`${index+1} / ${slides.length}`;document.getElementById('deck-progress-fill').style.width=`${(index+1)/slides.length*100}%`;schedule();}
  function go(value){index=Math.max(0,Math.min(slides.length-1,value));deck.scrollTo({left:index*deck.clientWidth,behavior:reduced.matches?'instant':'smooth'});update();}
  function setPlaying(value){playing=value;play.textContent=playing?'자동재생 일시정지':'자동재생 시작';play.setAttribute('aria-pressed',String(playing));status.setAttribute('aria-live',playing?'off':'polite');schedule();}
  function manual(value){setPlaying(false);go(value);}
  prev.addEventListener('click',()=>manual(index-1));next.addEventListener('click',()=>manual(index+1));play.addEventListener('click',()=>setPlaying(!playing));
  deck.addEventListener('pointerdown',()=>setPlaying(false),{passive:true});
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName))return;
    const target={ArrowRight:index+1,ArrowLeft:index-1,PageDown:index+1,PageUp:index-1,Home:0,End:slides.length-1};
    if(event.key in target){event.preventDefault();manual(target[event.key]);}
  });
  deck.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{index=Math.round(deck.scrollLeft/deck.clientWidth);update();},160);},{passive:true});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{if(reduced.matches)setPlaying(false);});
  let width=deck.clientWidth;
  new ResizeObserver(()=>{if(width!==deck.clientWidth){width=deck.clientWidth;deck.scrollTo({left:index*width,behavior:'instant'});}}).observe(deck);
  update();
})();
