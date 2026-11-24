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
 const elements=new Map(), timers=new Map();let timerId=0;
 const node=id=>{if(!elements.has(id))elements.set(id,{listeners:{},style:{},clientHeight:600,clientWidth:900,scrollTop:0,scrollLeft:0,children:[],addEventListener(name,fn){this.listeners[name]=fn;},setAttribute(name,value){this[name]=value;},scrollTo(value){this.scrollTop=value.top??this.scrollTop;this.scrollLeft=value.left??this.scrollLeft;}});return elements.get(id);};
 node(root).children=Array.from({length:count},()=>({}));
 const document={hidden:false,listeners:{},getElementById:node,addEventListener(name,fn){this.listeners[name]=fn;}};
 const context=vm.createContext({document,matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:fn=>{const id=++timerId;timers.set(id,fn);return id;},clearTimeout:id=>timers.delete(id),IntersectionObserver:class{constructor(fn){this.fn=fn;}observe(){this.fn([{isIntersecting:true}]);}},ResizeObserver:class{observe(){}}});
 vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return{node,document,timers};
}
const about=harness('about.js','process-gallery',10);
assert.equal(about.node('process-play')['aria-pressed'],'true');
about.node('process-next').listeners.click();
assert.equal(about.node('process-status').textContent,'2 / 10');
assert.equal(about.node('process-play')['aria-pressed'],'false');
about.node('process-gallery').listeners.keydown({key:'End',preventDefault(){}});
assert.equal(about.node('process-gallery').scrollTop,5400);
about.node('process-next').listeners.click();assert.equal(about.node('process-status').textContent,'1 / 10');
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
assert.equal((fs.readFileSync('about.html','utf8').match(/class="process-slide"/g)||[]).length,10);
assert.equal((fs.readFileSync('pitch.html','utf8').match(/class="slide[ "]/g)||[]).length,11);
console.log('PASS: About/deck assets, 10 gallery photos, 11 slides, playback/pause, wrap, visibility pause, keyboard navigation and boundaries.');
