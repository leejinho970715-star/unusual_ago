import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
for(const file of ['about.html','pitch.html']){
 const html=fs.readFileSync(file,'utf8');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,file);
 for(const [,ref] of html.matchAll(/(?:src|href)="([^"#]+)"/g))if(!ref.startsWith('http'))assert(fs.existsSync(ref.split('#')[0]),ref);
}
function harness(file,root,count){
 const elements=new Map(), timers=new Map();let timerId=0, created=0, now=1000;
 const node=id=>{if(!elements.has(id)){
  const classes=new Set();
  elements.set(id,{listeners:{},dataset:{},style:{setProperty(name,value){this[name]=value;}},classList:{add:name=>classes.add(name),remove:name=>classes.delete(name),contains:name=>classes.has(name),toggle(name,on){if(on)classes.add(name);else classes.delete(name);}},clientHeight:600,clientWidth:900,scrollTop:0,scrollLeft:0,children:[],addEventListener(name,fn){this.listeners[name]=fn;},setAttribute(name,value){this[name]=value;},getAttribute(name){return this[name]||'Photo';},append(child){this.children.push(child);},querySelector(){return this.image??= {};},setPointerCapture(id){this.pointer=id;},hasPointerCapture(id){return this.pointer===id;},releasePointerCapture(){this.pointer=null;},scrollTo(value){this.scrollTop=value.top??this.scrollTop;this.scrollLeft=value.left??this.scrollLeft;}});
 }return elements.get(id);};
 node(root).children=Array.from({length:count},(_,i)=>node(`slide-${i}`));
 const document={hidden:false,listeners:{},getElementById:node,createElement:()=>node(`created-${created++}`),addEventListener(name,fn){this.listeners[name]=fn;}};
 const context=vm.createContext({document,performance:{now:()=>now},matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:fn=>{const id=++timerId;timers.set(id,fn);return id;},clearTimeout:id=>timers.delete(id),IntersectionObserver:class{constructor(fn){this.fn=fn;}observe(){this.fn([{isIntersecting:true,intersectionRatio:1}]);}},ResizeObserver:class{observe(){}}});
 vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return{node,document,timers,advance(ms){now+=ms;}};
}
const about=harness('about.js','process-gallery',10);
assert.equal(about.node('process-play')['aria-pressed'],'true');
about.node('process-next').listeners.click();
assert.equal(about.node('process-status').textContent,'02 / 10');
assert.equal(about.node('slide-1').inert,false);
assert.equal(about.node('slide-0')['aria-hidden'],'true');
assert.equal(about.node('process-pagination').children.length,10);
assert.equal(about.node('process-play')['aria-pressed'],'false');
about.node('process-gallery').listeners.keydown({key:'End',preventDefault(){}});
assert.equal(about.node('slide-9').classList.contains('is-current'),true);
about.node('process-next').listeners.click();assert.equal(about.node('process-status').textContent,'01 / 10');
// A wheel gesture advances only once; scrolling outward at the end is released.
let prevented=false;
const wheel={deltaY:100,deltaX:0,deltaMode:0,preventDefault(){prevented=true;}};
about.node('process-gallery').listeners.wheel(wheel);
about.node('process-gallery').listeners.wheel(wheel);
assert.equal(about.node('process-status').textContent,'02 / 10');assert(prevented);
about.node('process-gallery').listeners.keydown({key:'End',preventDefault(){}});
about.advance(1000);prevented=false;about.node('process-gallery').listeners.wheel(wheel);assert.equal(prevented,false);
// Vertical drag wraps to the first card; horizontal/cancelled gestures do not move.
const pointer={isPrimary:true,button:0,pointerId:1,clientX:80,clientY:200};
about.node('process-gallery').listeners.pointerdown(pointer);
about.node('process-gallery').listeners.pointerup({...pointer,type:'pointerup',clientY:100});
assert.equal(about.node('process-status').textContent,'01 / 10');
about.node('process-gallery').listeners.pointerdown(pointer);
about.node('process-gallery').listeners.pointercancel({...pointer,type:'pointercancel',clientY:100});
assert.equal(about.node('process-status').textContent,'01 / 10');
about.node('process-play').listeners.click();assert.equal(about.node('process-play')['aria-pressed'],'true');
about.document.hidden=true;about.document.listeners.visibilitychange();assert.equal(about.timers.size,0);
const deck=harness('pitch.js','deck',11);
assert.equal(deck.node('deck-prev').disabled,true);
deck.node('deck-next').listeners.click();assert.equal(deck.node('deck-status').textContent,'2 / 11');
deck.document.listeners.keydown({key:'End',target:{tagName:'MAIN'},preventDefault(){}});
assert.equal(deck.node('deck-next').disabled,true);assert.equal(deck.node('deck').scrollLeft,9000);
deck.node('deck-play').listeners.click();assert.equal(deck.node('deck-play')['aria-pressed'],'true');
deck.document.listeners.keydown({key:'Home',target:{tagName:'MAIN'},preventDefault(){}});
assert.equal(deck.node('deck-play')['aria-pressed'],'false');assert.equal(deck.node('deck-status').textContent,'1 / 11');
// One wheel gesture advances exactly one page, even with a long inertia tail.
const deckWheel={deltaY:100,deltaX:0,deltaMode:0,preventDefault(){}};
deck.document.listeners.wheel(deckWheel);
assert.equal(deck.node('deck-status').textContent,'2 / 11');
for(let i=0;i<12;i++){deck.advance(80);deck.document.listeners.wheel(deckWheel);}
assert.equal(deck.node('deck-status').textContent,'2 / 11');
deck.advance(250);deck.document.listeners.wheel(deckWheel);
assert.equal(deck.node('deck-status').textContent,'3 / 11');
deck.advance(700);deck.document.listeners.wheel({...deckWheel,deltaY:-100});
assert.equal(deck.node('deck-status').textContent,'2 / 11');
deck.advance(700);let zoomPrevented=false;
deck.document.listeners.wheel({...deckWheel,ctrlKey:true,preventDefault(){zoomPrevented=true;}});
assert.equal(zoomPrevented,false);assert.equal(deck.node('deck-status').textContent,'2 / 11');
deck.document.listeners.keydown({key:'End',target:{tagName:'MAIN'},preventDefault(){}});
deck.advance(700);deck.document.listeners.wheel(deckWheel);
assert.equal(deck.node('deck-status').textContent,'11 / 11');
deck.document.listeners.keydown({key:'Home',target:{tagName:'MAIN'},preventDefault(){}});
deck.advance(700);deck.document.listeners.wheel({...deckWheel,deltaY:-100});
assert.equal(deck.node('deck-status').textContent,'1 / 11');
assert.equal((fs.readFileSync('about.html','utf8').match(/class="process-slide"/g)||[]).length,10);
assert.equal((fs.readFileSync('pitch.html','utf8').match(/class="slide[ "]/g)||[]).length,11);
console.log('PASS: About/deck assets, 10 animated gallery cards, pagination, wheel lock, swipe/cancel, playback/pause, 11 slides, keyboard navigation and boundaries.');
