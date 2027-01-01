(() => {
  'use strict';
  const KEY='wd-editorial-progress-v1', LANG='wd-lang';
  const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>Array.from(el.querySelectorAll(q));
  function get(key,fallback){try{return localStorage.getItem(key)??fallback}catch{return fallback}}
  function load(){try{const x=JSON.parse(get(KEY,'{}')); return Object.fromEntries(['read','notes','saved','checks'].map(k=>[k,x?.[k]&&typeof x[k]==='object'&&!Array.isArray(x[k])?x[k]:{}]))}catch{return {read:{},notes:{},saved:{},checks:{}}}}
  function save(field,id,value){try{const x=load();x[field][id]=value;localStorage.setItem(KEY,JSON.stringify(x));window.dispatchEvent(new Event('wd-progress'));return true}catch{return false}}
  const lang=()=>['zh','en','bi'].includes(get(LANG,''))?get(LANG,'zh'):'zh';
  function setLang(mode){document.body.dataset.lang=mode;try{localStorage.setItem(LANG,mode)}catch{};$$('[data-lang-mode]').forEach(e=>e.value=mode);$$('[data-ui-zh][data-ui-en]').forEach(e=>e.textContent=mode==='en'?e.dataset.uiEn:e.dataset.uiZh)}
  const langTarget=$('[data-language]');if(langTarget){
    langTarget.innerHTML='<label>阅读语言 <select data-lang-mode aria-label="Reading language"><option value="zh">中文为主</option><option value="en">English first</option><option value="bi">双语对照</option></select></label>';
    $('[data-lang-mode]',langTarget).addEventListener('change',e=>setLang(e.target.value));
  }
  // Only explicit bilingual paragraph pairs are switched. English study passages remain English.
  setLang(lang());
  // Legacy edition chrome only; never rewrite article content or private data.
  if(typeof document.title==='string')document.title=document.title.replace(/\s*[·|｜]\s*(?:Wonder\s*&\s*Discovery|惊奇与探索)\s*$/i,'');
  $$('a[href="../index.html"],a[href="index.html"],a.brand').forEach(a=>{if(/惊奇与探索|Wonder\s*&\s*Discovery/i.test(a.textContent))a.textContent='首页'});
  // Update legacy navigation labels without modifying dated editions or learning records.
  $$('a[href^="lab.html?date="]').forEach(a=>{const label=a.textContent;if(label.includes('English Lab')||label.includes('英语实验室'))a.textContent=label.replaceAll('English Lab','English Practice').replaceAll('英语实验室','英语练习')});
  function splitSentences(text){const t=text.trim().replace(/\s+/g,' ');if(!t)return [];if(typeof Intl.Segmenter==='function')return [...new Intl.Segmenter('en',{granularity:'sentence'}).segment(t)].map(v=>v.segment.trim()).filter(Boolean);return t.match(/[^.!?]+(?:[.!?]+|$)/g)?.map(x=>x.trim()).filter(Boolean)||[t]}
  let cancelActive=()=>{};
  function speaker(scope){
    const host=$('[data-speech-controls]',scope);if(!host)return; const synth=window.speechSynthesis;
    const texts=$$('[data-speech-text],[data-read]',scope).filter(x=>x.closest('[data-speech-scope]')===scope).map(x=>x.textContent.trim()).filter(Boolean);
    const sentences=texts.flatMap(splitSentences); if(!sentences.length)return;
    host.classList.add('wd-speech');
    host.innerHTML='<div class="wd-controls"><button type="button" data-play-all>▶ 全文</button><button type="button" data-stop>■ 停止</button><label>口音 <select data-accent><option value="en-GB">UK</option><option value="en-US">US</option></select></label><label>倍速 <select data-rate><option>0.75</option><option selected>0.9</option><option>1</option><option>1.15</option><option>1.3</option></select></label></div><div class="wd-controls"><label>句子 <select data-sentence aria-label="Sentence number"></select></label><button type="button" data-prev aria-label="Previous sentence">‹</button><button type="button" data-play-one>▶ 单句</button><button type="button" data-next aria-label="Next sentence">›</button><label><input type="checkbox" data-loop> 循环</label></div><p class="wd-sentence-preview" aria-live="polite"></p><div class="wd-controls"><label><input type="checkbox" data-listen> 先听后看</label><label><input type="checkbox" data-hide-translation> 隐去译文</label><label data-highlight-label><input type="checkbox" data-highlight> 生词高亮</label></div><span class="wd-status" role="status"></span>';
    const q=x=>$(x,host),sel=q('[data-sentence]'),stat=q('.wd-status'),accent=q('[data-accent]'),rate=q('[data-rate]'),loop=q('[data-loop]');let token=0; let currentUtterance=null;
    const setStatus=x=>stat.textContent=x;
    sentences.forEach((_,i)=>{const o=document.createElement('option');o.value=i;o.textContent=(i+1)+' / '+sentences.length;sel.append(o)});
    const preview=()=>q('.wd-sentence-preview').textContent=sentences[Number(sel.value)]||'';
    function stop(){token++;if(synth)synth.cancel();currentUtterance=null;}
    function announce(){if(!synth){setStatus('此设备不支持合成朗读。');return}const voices=synth.getVoices(),matched=voices.filter(v=>v.lang.replace('_','-').toLowerCase()===accent.value.toLowerCase());setStatus(matched.length?'设备 TTS · '+accent.value+'（'+matched.length+' 个可用声线）':'设备 TTS · '+accent.value+' 声线尚未检测到；请安装相应语音或切换口音。')}
    function play(text,repeat=false){if(!synth||!window.SpeechSynthesisUtterance){setStatus('此设备不支持合成朗读。');return} cancelActive();cancelActive=stop;stop();const own=token;
      function run(){if(own!==token)return;const u=new SpeechSynthesisUtterance(text);currentUtterance=u;u.lang=accent.value;u.rate=Number(rate.value);const voices=synth.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase()===u.lang.toLowerCase());const voice=voices.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||voices[0];if(!voice){setStatus('未找到所选口音的设备声线，请安装该语音或切换口音。');return}u.voice=voice;u.onstart=()=>{if(own===token)setStatus('设备 TTS · '+(voice?voice.name:u.lang+'（设备默认匹配）')+' · '+u.rate+'×')};u.onerror=e=>{if(own===token)setStatus('朗读中断：'+e.error)};u.onend=()=>{if(own!==token)return;if(repeat&&loop.checked)run();else{currentUtterance=null;setStatus('播放完成 · 设备 TTS')}};synth.speak(u)}
      run()
    }
    q('[data-play-all]').onclick=()=>play(texts.join(' '));q('[data-play-one]').onclick=()=>play(sentences[Number(sel.value)],true);q('[data-stop]').onclick=()=>{cancelActive();setStatus('已停止')};
    function step(d){sel.value=String(Math.max(0,Math.min(sentences.length-1,Number(sel.value)+d)));preview();}q('[data-prev]').onclick=()=>step(-1);q('[data-next]').onclick=()=>step(1);sel.onchange=preview;accent.onchange=announce;
    function setSpeechVisibility(kind,hidden){const selector=kind==='listen'?'[data-read],[data-speech-text],.wd-translation,.wd-sentence-preview':'.wd-translation';scope.dataset[kind+'Hidden']=String(hidden);$$(selector,scope).filter(x=>x.closest('[data-speech-scope]')===scope).forEach(x=>{x.hidden=scope.dataset.listenHidden==='true'||(x.matches('.wd-translation')&&scope.dataset.translationHidden==='true')})}
    q('[data-listen]').onchange=e=>setSpeechVisibility('listen',e.target.checked);q('[data-hide-translation]').onchange=e=>setSpeechVisibility('translation',e.target.checked);
    const words=(scope.dataset.vocab||'').split('|').filter(Boolean);if(!words.length)q('[data-highlight-label]').hidden=true;else{
      const re=new RegExp('\\b('+words.map(w=>w.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|')+')\\b','gi');
      let marked=false;q('[data-highlight]').onchange=e=>{if(!marked&&e.target.checked){$$('[data-read],[data-speech-text]',scope).filter(x=>x.closest('[data-speech-scope]')===scope).forEach(p=>{const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(const n of nodes){const str=n.textContent;if(!str.match(re))continue;let frag=document.createDocumentFragment(),last=0;for(const m of str.matchAll(re)){frag.append(str.slice(last,m.index));const mark=document.createElement('mark');mark.textContent=m[0];frag.append(mark);last=m.index+m[0].length}frag.append(str.slice(last));n.replaceWith(frag)}});marked=true}scope.classList.toggle('wd-mark',e.target.checked);$$('mark',scope).filter(x=>x.closest('[data-speech-scope]')===scope).forEach(m=>{m.style.background=e.target.checked?'':'transparent';m.style.color=e.target.checked?'':'inherit'})}
    }
    $$('[data-speak]',scope).filter(x=>x.closest('[data-speech-scope]')===scope).forEach(b=>b.onclick=()=>play(b.dataset.speak));preview();announce();if(synth)synth.addEventListener('voiceschanged',announce);
  }
  $$('[data-speech-scope]').forEach(speaker);window.addEventListener('pagehide',()=>cancelActive());
  $$('[data-reflect]').forEach(host=>{
    const id=host.dataset.reflect;const q=x=>$(x,host),state=load();
    if(q('[data-read-check]')){const c=q('[data-read-check]');c.checked=state.read[id]===true;c.onchange=()=>feedback(save('read',id,c.checked));}
    if(q('[data-save-question]')){const c=q('[data-save-question]');c.checked=state.saved[id]===true;c.onchange=()=>feedback(save('saved',id,c.checked));}
    if(q('textarea')){const t=q('textarea');t.value=typeof state.notes[id]==='string'?state.notes[id]:'';q('[data-save-note]').onclick=()=>feedback(save('notes',id,t.value.slice(0,4000)));}
    if(q('[data-reveal]')){q('[data-reveal]').onclick=()=>{const a=q('[data-answer]');a.hidden=!a.hidden;q('[data-reveal]').setAttribute('aria-expanded',String(!a.hidden));}}
    function feedback(ok){const status=q('[data-local-status]');if(status)status.textContent=ok?'已保存在此浏览器。':'浏览器存储不可用，未保存。'}
  });
  function renderProgress(){const list=$('[data-archive-progress]');if(!list)return;const state=load(),items=$$('[data-archive-date]');const n=items.filter(x=>state.read['issues/'+x.dataset.archiveDate+'.html']===true).length;const p=$('[data-progress-meter]');if(p){p.max=items.length||1;p.value=n}list.textContent='已读 '+n+' / '+items.length+' 期（手动标记）';items.forEach(x=>{const c=$('input',x);if(c)c.checked=state.read['issues/'+x.dataset.archiveDate+'.html']===true});const s=$('[data-saved-count]');if(s)s.textContent='收藏的问题：'+Object.values(state.saved).filter(v=>v===true).length;const listSaved=$('[data-saved-list]');if(listSaved){listSaved.replaceChildren();for(const [key,on] of Object.entries(state.saved)){if(on!==true)continue;const path=key==='studio-feedback-2026-12-30'?'#studio':key;if(!/^(?:#studio|(?:issues|topics|english)\/[a-z0-9-]+\.html)$/.test(path))continue;const li=document.createElement('li'),a=document.createElement('a');a.href=path;const matching=$$('a[href]').find(x=>x.getAttribute('href')===path&&x.textContent.trim());a.textContent=matching?matching.textContent.trim():path;li.append(a);listSaved.append(li)}}}
  $$('[data-archive-date]').forEach(x=>{const c=$('input',x);if(c)c.onchange=()=>{if(!save('read','issues/'+x.dataset.archiveDate+'.html',c.checked)){c.checked=!c.checked;const p=$('[data-archive-progress]');if(p)p.textContent='存储不可用，未保存'}}});
  window.addEventListener('wd-progress',renderProgress);window.addEventListener('storage',renderProgress);renderProgress();
  function revealHash(){const id=location.hash.slice(1);if(!id)return;const e=document.getElementById(id);if(e){let parent=e.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}if(e.tagName==='DETAILS')e.open=true;}}
  revealHash();window.addEventListener('hashchange',revealHash);
})();
