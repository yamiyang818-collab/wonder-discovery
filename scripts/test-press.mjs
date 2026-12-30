import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const core=require('../assets/workbench-core.js');
const read=p=>fs.readFileSync(p,'utf8');
const archive=JSON.parse(read('english/press/index.json'));
const search=JSON.parse(read('data/search-index.json'));
const hub=read('english/press/index.html'), dates=new Set(), ids=new Set(), sourcesByURL=new Map();
assert.ok(archive.length>0);
for(const [i,entry] of archive.entries()){
  assert.ok(core.validDate(entry.date));assert.ok(!ids.has(entry.id));ids.add(entry.id);
  if(i)assert.ok(archive[i-1].date>=entry.date);
  assert.equal(entry.path,'english/press/'+entry.id+'.html');
  assert.ok(hub.includes('href="'+entry.id+'.html"'));
  assert.equal(search.filter(x=>x.path===entry.path).length,1);
  assert.ok(entry.articles.length>=3&&entry.articles.length<=5);
  const html=read(entry.path);
  assert.ok(html.includes('data-press-date="'+entry.date+'"'));
  assert.equal((html.match(/data-speech-controls/g)||[]).length,entry.articles.length);
  assert.equal((html.match(/data-press-complete/g)||[]).length,entry.articles.length);
  assert.equal((html.match(/data-save-phrase/g)||[]).length,entry.expressions);
  assert.equal((html.match(/data-phrase=/g)||[]).length,entry.expressions);
  assert.ok(html.includes('id="transfer"')&&html.includes('data-save-note')&&html.includes('data-answer hidden'));
  const articleIds=new Set();
  for(const article of entry.articles){
    assert.ok(!articleIds.has(article.id));articleIds.add(article.id);
    assert.ok(article.url.startsWith('https://')&&article.source&&article.published&&article.access);
    assert.ok(core.validDate(article.verified));
    assert.ok(article.quoteWords>0&&article.quoteWords<=25);
    sourcesByURL.set(article.url,(sourcesByURL.get(article.url)||0)+article.quoteWords);
    const section=html.split('id="'+article.id+'" data-press-article=')[1]?.split('</article>')[0];
    assert.ok(section&&section.includes(article.url)&&section.includes('data-speech-scope')&&section.includes('data-answer hidden'));
    let count=0;
    for(const p of section.matchAll(/<p class="reading-text" lang="en" data-read>(.*?)<\/p>/g))count+=p[1].split(/\s+/).length;
    assert.equal(count,article.bridgeWords);assert.ok(count>=150&&count<=250);
    assert.equal((section.match(/class="wd-translation"/g)||[]).length,(section.match(/data-read>/g)||[]).length);
    if(article.audioPath){
      assert.ok(fs.statSync(article.audioPath).size>5000);
      assert.ok(article.audioSeconds>0&&article.audioType.includes('synthetic'));
      const bounds=JSON.parse(section.match(/data-boundaries='([^']+)'/)[1]);
      assert.equal(bounds.length,article.sentenceCount+1);
      assert.equal(bounds[0],0);assert.equal(bounds.at(-1),article.audioSeconds);
      assert.ok(bounds.every((n,i)=>Number.isFinite(n)&&(!i||n>bounds[i-1])));
      const sentenceCount=[...section.matchAll(/<p class="reading-text" lang="en" data-read>(.*?)<\/p>/g)]
        .flatMap(p=>Array.from(new Intl.Segmenter('en',{granularity:'sentence'}).segment(p[1]))).length;
      assert.equal(article.sentenceCount,sentenceCount);
      assert.ok(section.includes('data-fallback-one')&&section.includes('data-fallback-all'));
    }
  }
}
assert.ok([...sourcesByURL.values()].every(n=>n<=25));
assert.equal(search.filter(x=>x.path==='english/press/index.html').length,1);
for(const [p,href] of [['index.html','english/press/index.html'],['english/index.html','press/index.html'],['english/lab.html','press/index.html'],['workbench.html','english/press/index.html']])assert.ok(read(p).includes('href="'+href+'"'));
const stored={id:'2026-12-30:share',word:'share',due:'2027-01-04',reviews:2};
const map=new Map([[core.VOCAB_KEY,JSON.stringify({cards:{[stored.id]:stored},other:'preserve'})],['wd-workbench-v1','private'],['wd-editorial-progress-v1',JSON.stringify({read:{'press/ai-and-energy/mechanism':true}})]]);
const topic={dataset:{pressDate:'2026-12-30'}};
const row={dataset:{phrase:'depend on',meaning:'取决于',example:'It depends on the conditions.',translation:'取决于条件。'}};
const button={addEventListener(_,f){this.click=f},closest(){return row}};
row.querySelector=()=>button;
const phraseStatus={},progress={},marker={closest:()=>({dataset:{reflect:'press/ai-and-energy/mechanism'}})};
const doc={documentElement:{dataset:{}},querySelector:q=>({'[data-press-topic]':topic,'#phrase-status':phraseStatus,'#press-progress':progress}[q]||null),querySelectorAll:q=>({'[data-phrase]':[row],'[data-save-phrase]':[button],'[data-press-complete]':[marker]}[q]||[])};
const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
const events={};const window={WDWorkbench:core,addEventListener:(n,f)=>{events[n]=f}};
vm.runInNewContext(read('assets/press-v2.js'),{window,document:doc,localStorage:storage});
assert.equal(button.disabled,false);assert.match(progress.textContent,/1 \/ 1/);
button.click();
let book=JSON.parse(map.get(core.VOCAB_KEY));assert.deepEqual(book.cards[stored.id],stored);
assert.equal(book.other,'preserve');assert.equal(book.cards['2026-12-30:depend on'].word,'depend on');assert.equal(button.disabled,true);
assert.equal(map.get('wd-workbench-v1'),'private');
const before=map.get(core.VOCAB_KEY);button.click();assert.equal(map.get(core.VOCAB_KEY),before);
map.set(core.VOCAB_KEY,'corrupt');events.pageshow();assert.equal(button.disabled,true);button.click();assert.equal(map.get(core.VOCAB_KEY),'corrupt');
console.log('Press: actual source archive, three reading bridges, translations, links, separated practice, eight phrase cards, real manual progress and non-destructive vocabulary save passed.');

// Simulate actual media controls with a two-sentence audio element and matching offsets.
const control=(extras={})=>({listeners:{},addEventListener(n,f){this.listeners[n]=f},...extras});
const astatus={}, full=control(), one=control(), rate=control({value:'0.75'}), sentence=control({options:[{},{}],value:'1'}), loop=control({checked:false});
const audio=control({dataset:{boundaries:'[0,2,5]'},paused:true,currentTime:0,playbackRate:1,ended:false,
  play(){this.paused=false;this.listeners.play?.();return Promise.resolve();},
  pause(){this.paused=true;this.listeners.pause?.();}});
const scope={querySelector:q=>({'[data-rate]':rate,'[data-sentence]':sentence,'[data-loop]':loop}[q]),querySelectorAll:()=>[]};
const box={querySelector:q=>({audio,'[data-fallback-status]':astatus,'[data-fallback-one]':one,'[data-fallback-all]':full}[q]),closest:()=>scope};
const audioDoc={...doc,querySelectorAll:q=>({'[data-fallback] audio':[audio],'[data-fallback]':[box],'[data-phrase]':[],'[data-save-phrase]':[],'[data-press-complete]':[marker]}[q]||[])};
map.set(core.VOCAB_KEY,'{"cards":{}}');
vm.runInNewContext(read('assets/press-v2.js'),{window,document:audioDoc,localStorage:storage});
assert.match(astatus.textContent,/2 句定位/);
assert.equal(audio.playbackRate,.75);
one.listeners.click();assert.equal(audio.paused,false);assert.equal(audio.currentTime,2);
audio.currentTime=5;audio.listeners.timeupdate();assert.equal(audio.paused,true);assert.match(astatus.textContent,/当前句播放完成/);
loop.checked=true;one.listeners.click();audio.currentTime=5;audio.listeners.timeupdate();assert.equal(audio.paused,false);assert.equal(audio.currentTime,2);
full.listeners.click();assert.equal(audio.currentTime,0);
console.log('Static audio fallback: init, speed, full track, sentence seeking, stop-at-boundary and sentence loop passed.');
