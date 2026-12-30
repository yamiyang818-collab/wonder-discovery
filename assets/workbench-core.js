/* Shared deterministic workbench utilities; no network or storage side effects at import. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WDWorkbench = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const SESSION_KEY = 'wd-workbench-v1';
  const VOCAB_KEY = 'wd-vocab-v1';
  const INTERVALS = [1, 3, 7, 14, 30];

  function shanghaiDate(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    const get = x => parts.find(p => p.type === x).value;
    return get('year') + '-' + get('month') + '-' + get('day');
  }
  function addDays(day, count) {
    const date = new Date(day + 'T00:00:00Z');
    if (!Number.isFinite(date.getTime()) || !Number.isInteger(count)) throw new Error('Invalid date or interval');
    date.setUTCDate(date.getUTCDate()+count);
    return date.toISOString().slice(0,10);
  }
  function safeLoad(storage, key, fallback) {
    try { const raw = storage.getItem(key); if (!raw) return {value:fallback,ok:true}; const data=JSON.parse(raw); return data && typeof data==='object' && !Array.isArray(data) ? {value:data,ok:true} : {value:fallback,ok:false}; }
    catch (_) { return {value:fallback,ok:false}; }
  }
  function safeSave(storage,key,value) {
    try { storage.setItem(key,JSON.stringify(value)); return true; } catch (_) { return false; }
  }
  function validDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s; }
  function cardId(date, word) { return date + ':' + String(word).trim().toLowerCase(); }
  function createCard(date, item, now=shanghaiDate()) {
    return {id:cardId(date,item.word),sourceDate:date,word:item.word,phonetic:item.phonetic||'',meaning:item.meaning||'',example:item.example||'',translation:item.translation||'',due:now,stage:0,reviews:0,last:null};
  }
  function reviewCard(card, remembered, today=shanghaiDate()) {
    if (!validDate(today)) throw new Error('Invalid review date');
    const stage = Number.isInteger(card.stage) ? Math.min(INTERVALS.length-1,Math.max(0,card.stage)) : 0;
    const wait=remembered ? INTERVALS[stage] : 1;
    return {...card,stage:remembered?Math.min(stage+1,INTERVALS.length-1):0,reviews:(Number.isInteger(card.reviews)?card.reviews:0)+1,last:{date:today,remembered:!!remembered},due:addDays(today,wait)};
  }
  function dueCards(cards,today=shanghaiDate()) {
    return Object.values(cards||{}).filter(c=>c && typeof c.id==='string' && validDate(c.due) && c.due<=today).sort((a,b)=>a.due.localeCompare(b.due)||a.id.localeCompare(b.id));
  }
  function scoreAnswers(questions, answers) {
    const rows=questions.map((q,i)=>({attempted:answers[i]!==undefined&&answers[i]!==null&&answers[i]!=='',correct:answers[i]!==undefined&&Number(answers[i])===q.answer}));
    return {answered:rows.filter(r=>r.attempted).length,correct:rows.filter(r=>r.attempted&&r.correct).length,total:questions.length,rows};
  }
  function completeOutput(fields, checked, required, rubricCount) {
    return required.every(k=>typeof fields[k]==='string'&&fields[k].trim().length>0) && Array.isArray(checked) && Array.from({length:rubricCount},(_,i)=>i).every(i=>checked.includes(i));
  }
  function renderTokenParts(text, words) {
    const terms = words.filter(w=>typeof w.word==='string'&&w.word.trim()).map(w=>[w.word.toLowerCase(),w]);
    const byForm=new Map();
    const irregular={manage:['managed','manages','managing'],share:['shared','shares','sharing'],remain:['remains','remained','remaining'],revise:['revised','revises','revising'],resolve:['resolved','resolves','resolving']};
    for(const [word,item] of terms){byForm.set(word,item);if(/^[a-z]+$/.test(word)){byForm.set(word+'s',item);for(const f of (irregular[word]||[]))byForm.set(f,item);}}
    const pieces=String(text).split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g);
    return pieces.map(t=>({text:t,item:byForm.get(t.toLowerCase())||null})).filter(p=>p.text);
  }
  return {SESSION_KEY,VOCAB_KEY,INTERVALS,shanghaiDate,addDays,safeLoad,safeSave,validDate,cardId,createCard,reviewCard,dueCards,scoreAnswers,completeOutput,renderTokenParts};
});
