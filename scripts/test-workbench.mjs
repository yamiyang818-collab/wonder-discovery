import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const c=require('../assets/workbench-core.js');
assert.equal(c.shanghaiDate(new Date('2026-12-30T15:59:59Z')),'2026-12-30');
assert.equal(c.shanghaiDate(new Date('2026-12-30T16:00:00Z')),'2026-12-31');
assert.equal(c.addDays('2026-12-31',1),'2027-01-01');
assert.equal(c.addDays('2028-02-28',1),'2028-02-29');
const word={word:'share',phonetic:'/ʃeə/',meaning:'共享',example:'They share water.',translation:'他们共用水。'};
let card=c.createCard('2026-12-30',word,'2026-12-30');assert.equal(card.due,'2026-12-30');assert.equal(card.id,'2026-12-30:share');
const seq=['2026-12-31','2027-01-03','2027-01-10','2027-01-24','2027-02-23','2027-03-25'];for(const d of seq){card=c.reviewCard(card,true,card.due);assert.equal(card.due,d)}
assert.equal(card.reviews,6);card=c.reviewCard(card,false,'2027-03-25');assert.equal(card.due,'2027-03-26');assert.equal(card.stage,0);
assert.equal(c.dueCards({x:card},'2027-03-25').length,0);assert.equal(c.dueCards({x:card},'2027-03-26').length,1);
assert.equal(c.dueCards({x:{id:'x',due:'invalid'}},'2027-03-26').length,0);
assert.notEqual(c.cardId('2026-12-30','Share'),c.cardId('2026-12-31','share'));
const parts=c.renderTokenParts('They shared resources, but not every word.',[word,{word:'resource',meaning:'资源'}]);assert.equal(parts.map(x=>x.text).join(''),'They shared resources, but not every word.');assert.deepEqual(parts.filter(x=>x.item).map(x=>x.item.word),['share','resource']);
const score=c.scoreAnswers([{answer:1},{answer:0},{answer:2}],[1,0,null]);assert.equal(score.answered,2);assert.equal(score.correct,2);assert.equal(score.total,3);
assert.equal(c.completeOutput({a:'evidence',b:'limit'},[0,1],['a','b'],2),true);assert.equal(c.completeOutput({a:' ',b:'limit'},[0,1],['a','b'],2),false);assert.equal(c.completeOutput({a:'evidence',b:'limit'},[0,0],['a','b'],2),false);
const map=new Map([['wd-lesson-logic-foundations','preserve me']]);const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};assert.equal(c.safeLoad(storage,c.SESSION_KEY,{}).ok,true);assert.equal(c.safeSave(storage,c.VOCAB_KEY,{cards:{x:card}}),true);assert.equal(c.safeLoad(storage,c.VOCAB_KEY,{}).value.cards.x.reviews,7);assert.equal(map.get('wd-lesson-logic-foundations'),'preserve me');assert.equal(c.safeSave({setItem(){throw Error('blocked')}},c.VOCAB_KEY,{}),false);assert.equal(c.safeLoad({getItem(){throw Error('blocked')}},c.SESSION_KEY,{}).ok,false);
const html=fs.readFileSync('index.html','utf8');assert.ok(html.includes('id="workbench-start"'));assert.ok(html.includes('href="workbench.html"'));assert.ok(html.includes('href="english/lab.html"'));
const archive=JSON.parse(fs.readFileSync('english/index.json','utf8'));for(const lesson of archive){const s=fs.readFileSync(lesson.htmlPath,'utf8');assert.ok(s.includes('data-read'));assert.ok(s.includes('class="vocab"'));assert.ok((s.match(/data-speak=/g)||[]).length>=8);assert.ok(s.includes('class="wd-translation"'))}
for(const f of ['workbench.html','english/lab.html']) assert.ok(JSON.parse(fs.readFileSync('data/search-index.json','utf8')).some(e=>e.path===f));
console.log('Workbench regression: Shanghai date boundary, calendar intervals, remembered/forgotten scheduling, due queue, point-word tokens, objective score, output completeness, isolated storage, blocked storage, links and archive markup passed.');
