import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {value:id === 'type-select' ? 'ALL' : id === 'fashion-style' ? 'women' : '',innerHTML:'',hidden:false,listeners:{},add(){},addEventListener(name, callback){this.listeners[name]=callback;},focus(){}});
  return elements.get(id);
}
const buttons = ['ALL','NF','NT','SJ','SP'].map(group=>({dataset:{group},listeners:{},setAttribute(){},addEventListener(name,cb){this.listeners[name]=cb;}}));
const context = vm.createContext({document:{getElementById:element,querySelectorAll(){return buttons;}},Option:class {}});
vm.runInContext(fs.readFileSync('portfolio-data.js','utf8'),context);
const data = vm.runInContext('PORTFOLIO_TYPES',context);
assert.equal(data.length,64);
assert.equal(new Set(data.map(x=>x.code)).size,16);
assert.equal(new Set(data.map(x=>x.code+x.variant)).size,64);
for (const item of data) assert(fs.existsSync(`assets/types/${item.code.toLowerCase()}.jpg`));
vm.runInContext(fs.readFileSync('fashion-styles.js','utf8'),context);
vm.runInContext(fs.readFileSync('portfolio.js','utf8'),context);
assert.equal((element('portfolio-grid').innerHTML.match(/<details/g)||[]).length,64);
const womenMarkup = element('portfolio-grid').innerHTML;
element('fashion-style').value='men';element('fashion-style').listeners.change();
assert.notEqual(element('portfolio-grid').innerHTML, womenMarkup);
assert(element('portfolio-grid').innerHTML.includes('남성 스타일'));
const styles=vm.runInContext('FASHION_STYLES', context);
assert.equal(Object.keys(styles).length,16);
for(const [code, pair] of Object.entries(styles)) {
  assert.notEqual(pair.women.image,pair.men.image,code);
  assert.notEqual(pair.women.description,pair.men.description,code);
  for(const look of Object.values(pair)) assert(fs.existsSync(look.image),look.image);
}
buttons[1].listeners.click();
assert.equal((element('portfolio-grid').innerHTML.match(/<article/g)||[]).length,4);
element('type-select').value='INFJ';element('type-select').listeners.change();
assert.equal((element('portfolio-grid').innerHTML.match(/<details/g)||[]).length,4);
element('type-search').value='예언가';element('type-search').listeners.input();
assert.equal((element('portfolio-grid').innerHTML.match(/<details/g)||[]).length,1);
element('type-search').value='<script>';element('type-search').listeners.input();
assert.equal(element('empty-state').hidden,false);
element('reset-filters').listeners.click();
assert.equal((element('portfolio-grid').innerHTML.match(/<details/g)||[]).length,64);
const html=fs.readFileSync('portfolio.html','utf8');
for(const [,ref] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) if(!ref.startsWith('http')) assert(fs.existsSync(ref.split('#')[0]),ref);
console.log('PASS: 64 source variants, 16 portraits, group/type/search filters, empty state, reset and page assets.');
