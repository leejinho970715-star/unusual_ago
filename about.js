(() => {
  const gallery=document.getElementById('process-gallery');
  const slides=[...gallery.children];
  const play=document.getElementById('process-play');
  const status=document.getElementById('process-status');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!reduced.matches, visible=false, index=0, timer, scrollTimer;
  function schedule(){
    clearTimeout(timer);
    if(playing&&visible&&!document.hidden) timer=setTimeout(()=>go(index+1),5000);
  }
  function setPlaying(value){
    playing=value;
    play.textContent=playing?'자동재생 일시정지':'자동재생 시작';
    play.setAttribute('aria-pressed',String(playing));
    status.setAttribute('aria-live',playing?'off':'polite');
    schedule();
  }
  function go(next){
    index=(next+slides.length)%slides.length;
    gallery.scrollTo({top:index*gallery.clientHeight,behavior:reduced.matches?'instant':'smooth'});
    status.textContent=`${index+1} / ${slides.length}`;
    schedule();
  }
  function pause(){setPlaying(false);}
  play.addEventListener('click',()=>setPlaying(!playing));
  document.getElementById('process-prev').addEventListener('click',()=>{pause();go(index-1);});
  document.getElementById('process-next').addEventListener('click',()=>{pause();go(index+1);});
  ['pointerdown','wheel','focusin'].forEach(event=>gallery.addEventListener(event,pause,{passive:true}));
  gallery.addEventListener('keydown',event=>{
    const next={ArrowDown:index+1,ArrowUp:index-1,PageDown:index+1,PageUp:index-1,Home:0,End:slides.length-1};
    if(event.key in next){event.preventDefault();pause();go(next[event.key]);}
    if(event.key===' '){event.preventDefault();setPlaying(!playing);}
  });
  gallery.addEventListener('scroll',()=>{
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>{index=Math.max(0,Math.min(slides.length-1,Math.round(gallery.scrollTop/gallery.clientHeight)));status.textContent=`${index+1} / ${slides.length}`;schedule();},180);
  },{passive:true});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.35}).observe(gallery);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{if(reduced.matches)pause();});
  let width=gallery.clientWidth;
  new ResizeObserver(()=>{if(width!==gallery.clientWidth){width=gallery.clientWidth;gallery.scrollTo({top:index*gallery.clientHeight,behavior:'instant'});}}).observe(gallery);
  setPlaying(playing);
})();
