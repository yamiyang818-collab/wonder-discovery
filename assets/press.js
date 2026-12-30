/* Narrow-reading UI. Uses the existing vocabulary schema; never uploads learner data. */
(() => {
  'use strict';
  const core=window.WDWorkbench;
  const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
  try { document.documentElement.dataset.theme=localStorage.getItem('wd-theme')||'light'; } catch (_) {}
  $('#theme')?.addEventListener('click',()=>{
    const t=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=t;
    try { localStorage.setItem('wd-theme',t); } catch (_) {}
  });
  const topic=$('[data-press-topic]');
  if(!topic||!core)return;
  const date=topic.dataset.pressDate, status=$('#phrase-status');
  function readBook(){
    try {
      const r=core.safeLoad(localStorage,core.VOCAB_KEY,{cards:{}});
      if(!r.ok||!r.value.cards||typeof r.value.cards!=='object'||Array.isArray(r.value.cards))return null;
      return r.value;
    } catch (_) {return null;}
  }
  function paint(){
    const book=readBook();
    $$('[data-phrase]').forEach(row=>{
      const button=$('[data-save-phrase]',row);
      if(!book){button.disabled=true;button.textContent='存储不可用';return;}
      const card=book.cards[core.cardId(date,row.dataset.phrase)];
      button.disabled=!!card;
      button.textContent=card?'已收藏 · '+card.due:'收藏搭配';
    });
    if(!book)status.textContent='现有生词存储不可访问；不覆盖原数据。';
  }
  $$('[data-save-phrase]').forEach(button=>button.addEventListener('click',()=>{
    const row=button.closest('[data-phrase]'), book=readBook();
    if(!book||!core.validDate(date)){status.textContent='存储不可用，未收藏。';return;}
    const item={word:row.dataset.phrase,meaning:row.dataset.meaning,example:row.dataset.example,translation:row.dataset.translation,phonetic:''};
    const id=core.cardId(date,item.word);
    if(book.cards[id]){paint();return;}
    const next={...book,cards:{...book.cards,[id]:core.createCard(date,item)}};
    let ok=false;try{ok=core.safeSave(localStorage,core.VOCAB_KEY,next);}catch(_){}
    if(!ok){status.textContent='浏览器存储不可用，未收藏。';return;}
    status.textContent='已加入统一生词本：'+item.word+'；现在可去回忆。';
    paint();
  }));
  function progress(){
    const items=$$('[data-press-complete]');
    try{
      const r=core.safeLoad(localStorage,'wd-editorial-progress-v1',{read:{}});
      if(!r.ok)throw Error('Unreadable progress');
      const count=items.filter(input=>r.value.read?.[input.closest('[data-reflect]').dataset.reflect]===true).length;
      $('#press-progress').textContent=count+' / '+items.length+' 篇阅读与复述已手动标记（非掌握）。';
    }catch(_){$('#press-progress').textContent='无法读取本地进度；不显示虚构记录。';}
  }
  window.addEventListener('wd-progress',progress);
  window.addEventListener('storage',()=>{paint();progress()});
  // Re-read on returning from vocabulary lab so removed/reviewed cards are reflected.
  window.addEventListener('pageshow',()=>{paint();progress()});
  paint();progress();
})();
