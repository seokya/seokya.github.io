/* 석야문학관 시안 - 정적 사이트 (빌드 없이 file:// 과 GitHub Pages 모두 동작) */
const M = window.SEOKYA_META, IDX = window.SEOKYA_INDEX;
const BLOG = 'https://blog.naver.com/sukya0517/';
const HALL = Object.fromEntries(M.halls.map(h => [h.id, h]));
const $main = document.getElementById('main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img = (u, t = 'w773') => u ? `${u}?type=${t}` : '';
const fmtDate = d => d ? d.replace(/-/g, '. ') + '.' : '';
const byHall = h => IDX.filter(p => p.h === h);

function toggleNav(b){ const n=document.getElementById('nav'); n.classList.toggle('open'); b.setAttribute('aria-expanded', n.classList.contains('open')); }
window.toggleNav = toggleNav;

function card(p){
  return `<a class="card" href="#/work/${p.id}">
    ${p.i ? `<span class="th" style="background-image:url('${img(p.i)}')" role="img" aria-label="${esc(p.t)} 이미지"></span>` : ''}
    <span class="bd"><h4>${esc(p.t)}</h4><span class="meta">${esc(p.c)} · ${fmtDate(p.d)}</span>
    ${p.x ? `<span class="ex">${esc(p.x)}</span>` : ''}</span></a>`;
}
function vidCard(v){
  if (v.type === 'youtube') return `<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
    <span class="vt" style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')"></span>
    <span class="vb"><h4>${esc(v.title)}</h4><span class="meta">${esc(v.channel)} · ${fmtDate(v.date)}${v.note ? ' · ' + esc(v.note) : ''}</span></span></a>`;
  if (v.type === 'blog') return `<a class="vid" href="${BLOG}${v.id}" target="_blank" rel="noopener">
    <span class="vt" style="background:#2b2620"></span>
    <span class="vb"><h4>${esc(v.title)}</h4><span class="meta">석야 블로그 · ${fmtDate(v.date)} · ${esc(v.note)}</span></span></a>`;
  return '';
}
function localVidCard(v){
  return `<div class="vid local-vid"><video controls preload="none" playsinline poster="${v.poster}" src="${v.src}"></video>
    <span class="vb"><h4>${esc(v.title)}</h4><span class="meta">${esc(v.note)} · <a href="#/work/${v.blog}">원작 글 읽기</a></span></span></div>`;
}
function audioCard(v){
  return `<div class="audio-card"><span class="tag">노래</span><b>${esc(v.title)}</b>
    <p class="note" style="margin:.5em 0">${esc(v.note)} · <a href="#/work/${v.blog}">원작 글 읽기</a></p>
    <audio controls preload="none" src="${v.src}"></audio></div>`;
}
let lbOpen = false;
function lightbox(src, cap){
  const d = document.createElement('div'); d.className='lightbox'; d.innerHTML = `<div><img src="${src}" alt="${esc(cap)}"><p>${esc(cap)}</p></div>`;
  d.onclick = () => d.remove(); document.body.appendChild(d);
}
window.lightbox = lightbox;

/* ---------- pages ---------- */
function home(){
  const sijo = byHall('sijo').slice(0, 6), seohwa = byHall('seohwa').filter(p => p.i).slice(0, 6), prose = byHall('prose').slice(0,3);
  const fam = M.videos.filter(v => v.group === 'family'), tube = M.videos.filter(v => v.group === 'sijotube').slice(-3).reverse();
  const hallCards = [
    ['#/hall/sijo','시조·시관',HALL.sijo.desc,HALL.sijo.count],
    ['#/hall/seohwa','시서화관',HALL.seohwa.desc,HALL.seohwa.count],
    ['#/hall/prose','산문관',HALL.prose.desc,HALL.prose.count],
    ['#/books','저서관','펴낸 책의 표지와 책 속 연재 원고',HALL.books.count],
    ['#/hall/study','시조 연구·평론관',HALL.study.desc,HALL.study.count],
    ['#/media','노래·영상관','시가 노래가 되고, 시인이 직접 말하는 영상 기록',M.videos.length],
    ['#/hall/travel','문화유산 답사',HALL.travel.desc,HALL.travel.count],
    ['#/hall/heritage','옛 글씨·그림 이야기',HALL.heritage.desc,HALL.heritage.count],
    ['#/hall/about','석야를 말하다',HALL.about.desc,HALL.about.count],
  ];
  $main.innerHTML = `
  <div class="wrap">
    <section class="hero">
      <div>
        <div class="kicker">石野 申雄淳 · 시조시인 · 서예가 · 국문학자</div>
        <h1>석야문학관</h1>
        <p class="lead">시로 쓰고, 붓으로 그리고, 노래로 남기다.<br>2007년부터 오늘까지 석야가 블로그에 남긴 시조와 시, 글씨와 그림, 산문과 연구를 한곳에 모았습니다.</p>
        <div class="hero-stats">
          <div><b>${IDX.length.toLocaleString()}</b><span>보존한 글</span></div>
          <div><b>${HALL.sijo.count}</b><span>시조·시</span></div>
          <div><b>${HALL.seohwa.count}</b><span>시서화·서예</span></div>
          <div><b>${M.videos.length}</b><span>노래·영상</span></div>
        </div>
        <p style="margin-top:22px"><a class="btn" href="#/hall/sijo">시조 읽으러 가기</a> &nbsp; <a class="btn ghost" href="#/author">작가 소개</a></p>
      </div>
      <figure class="hero-calli" onclick="lightbox('${M.art[0].f}','${esc(M.art[0].t)}')" style="cursor:zoom-in;margin:0">
        <img src="${M.art[0].f}" alt="석야 신웅순 친필: 먹빛, 시조를 노래하다 - 석야 신웅순의 시·묵·악">
      </figure>
    </section>

    <section class="block"><div class="sec-h"><h2>전시실</h2><a href="#/more">전체 보기</a></div>
      <div class="halls">${hallCards.map(([u,n,d,c]) => `<a class="hall" href="${u}"><span class="cnt">${c}</span><h3>${n}</h3><p>${esc(d)}</p></a>`).join('')}</div>
    </section>

    <section class="block"><div class="sec-h"><h2>오늘의 시조</h2><a href="#/hall/sijo">시조·시관 전체</a></div>
      <div class="cards">${sijo.map(card).join('')}</div></section>

    <section class="block"><div class="sec-h"><h2>먹빛 그림 · 가족 소장 작품</h2><span class="muted" style="font-size:.85rem">제목·제작연도 확인 중</span></div>
      <div class="gallery">${M.art.slice(1).map(a => `<figure onclick="lightbox('${a.f}','${esc(a.t)}')"><img loading="lazy" src="${a.f}" alt="${esc(a.t)}"><figcaption>${esc(a.k)} · ${esc(a.t)}</figcaption></figure>`).join('')}</div></section>

    <section class="block"><div class="sec-h"><h2>최근 시서화</h2><a href="#/hall/seohwa">시서화관 전체</a></div>
      <div class="cards">${seohwa.map(card).join('')}</div></section>

    <section class="block"><div class="sec-h"><h2>시가 노래가 되다</h2><a href="#/media">노래·영상관</a></div>
      <div class="vids">${fam.map(v => v.type==='audio' ? audioCard(v) : v.type==='video' ? localVidCard(v) : vidCard(v)).join('')}${tube.map(vidCard).join('')}</div></section>

    <section class="block"><div class="sec-h"><h2>살아가는 이야기</h2><a href="#/hall/prose">산문관 전체</a></div>
      <div class="cards">${prose.map(card).join('')}</div></section>
  </div>`;
}

const HALL_STATE = {};
function hallPage(id, params){
  const h = HALL[id]; if (!h) return notFound();
  const st = HALL_STATE[id] = Object.assign({c:'', q:'', sort:'new', n:60}, HALL_STATE[id] || {}, params.c !== undefined ? {c: params.c} : {});
  const all = byHall(id);
  const cats = [...new Set(all.map(p => p.c))].map(c => [c, all.filter(p => p.c === c).length]).sort((a,b)=>b[1]-a[1]);
  $main.innerHTML = `<div class="wrap">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a> › 전시실</div><h1>${esc(h.name)}</h1><p>${esc(h.desc)}</p></div>
    <div class="tools"><input id="q" type="search" placeholder="제목·첫 구절 검색" value="${esc(st.q)}" aria-label="검색">
      <select id="sort" aria-label="정렬"><option value="new">최신순</option><option value="old">오래된순</option><option value="title">제목순</option></select>
      <span class="count" id="cnt"></span></div>
    ${cats.length > 1 ? `<div class="chips" role="group" aria-label="분류">${[['',all.length],...cats].map(([c,n]) => `<button class="chip${st.c===c?' on':''}" data-c="${esc(c)}">${c||'전체'} ${n}</button>`).join('')}</div>` : ''}
    <div class="cards" id="list"></div><button class="more" id="more">더 보기</button></div>`;
  const $q = document.getElementById('q'), $s = document.getElementById('sort'); $s.value = st.sort;
  const render = () => {
    let r = all.filter(p => (!st.c || p.c === st.c) && (!st.q || (p.t + ' ' + p.x).includes(st.q)));
    if (st.sort === 'old') r = r.slice().reverse(); if (st.sort === 'title') r = r.slice().sort((a,b)=>a.t.localeCompare(b.t,'ko'));
    document.getElementById('cnt').textContent = `${r.length.toLocaleString()}편`;
    document.getElementById('list').innerHTML = r.slice(0, st.n).map(card).join('') || '<p class="muted">찾는 글이 없습니다.</p>';
    document.getElementById('more').style.display = r.length > st.n ? 'block' : 'none';
  };
  $q.oninput = () => { st.q = $q.value.trim(); st.n = 60; render(); };
  $s.onchange = () => { st.sort = $s.value; render(); };
  document.getElementById('more').onclick = () => { st.n += 60; render(); };
  document.querySelectorAll('.chip').forEach(b => b.onclick = () => { st.c = b.dataset.c; st.n = 60; document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); render(); });
  render();
}

const loaded = {};
function loadChunk(key){
  if (window.SEOKYA_TEXT && window.SEOKYA_TEXT[key]) return Promise.resolve(window.SEOKYA_TEXT[key]);
  if (loaded[key]) return loaded[key];
  return loaded[key] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = `data/text/${key}.js`; s.onload = () => res(window.SEOKYA_TEXT[key]); s.onerror = rej; document.head.appendChild(s); });
}
async function workPage(id){
  const p = IDX.find(x => x.id === id); if (!p) return notFound();
  const h = HALL[p.h];
  $main.innerHTML = `<div class="wrap loading">불러오는 중…</div>`;
  let body = {text:'', imgs:[]};
  try { body = (await loadChunk(`${p.h}_${p.k}`))[id] || body; } catch(e) {}
  const list = byHall(p.h), i = list.indexOf(p), prev = list[i+1], next = list[i-1];
  const text = body.text.replace(/\n?\[이미지\]\n?/g, '\n').replace(/\n?\[영상\]\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim();
  const isLong = text.length > 1500;
  const imgsFirst = ['seohwa','travel','heritage'].includes(p.h);
  const imgsHtml = body.imgs.length ? `<div class="wimgs">${body.imgs.map((u, k) => `<img loading="lazy" src="${img(u)}" alt="${esc(p.t)} 이미지 ${k+1}" onclick="lightbox(this.src,'${esc(p.t)}')">`).join('')}</div>` : '';
  $main.innerHTML = `<div class="wrap"><article class="work">
    <div>
      <div class="crumb"><a href="#/">홈</a> › <a href="#/hall/${p.h}">${esc(h.name)}</a> › ${esc(p.c)}</div>
      <h1>${esc(p.t)}</h1>
      <div class="muted">석야 신웅순 · ${fmtDate(p.d)} 블로그 게시</div>
      ${imgsFirst ? imgsHtml : ''}
      ${text ? `<div class="text${isLong?' long':''}">${esc(text)}</div>` : ''}
      ${imgsFirst ? '' : imgsHtml}
      <p style="margin-top:22px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
        ${prev ? `<a href="#/work/${prev.id}">← ${esc(prev.t)}</a>` : '<span></span>'}
        ${next ? `<a href="#/work/${next.id}">${esc(next.t)} →</a>` : ''}</p>
    </div>
    <aside class="side">
      <div class="box"><h3>작품 정보</h3>
        <div>전시실: <a href="#/hall/${p.h}">${esc(h.name)}</a></div>
        <div>블로그 분류: <a href="#/hall/${p.h}?c=${encodeURIComponent(p.c)}">${esc(p.c)}</a></div>
        <div>게시일: ${fmtDate(p.d)}</div>
        <p style="margin:12px 0 0"><a class="btn" href="${BLOG}${p.id}" target="_blank" rel="noopener">블로그 원문 보기</a></p></div>
      <div class="box"><h3>출처 안내</h3><p class="note">본문은 석야 블로그 원문을 그대로 옮겼으며 고치지 않았습니다. 수록 지면이 있는 작품은 본문 끝에 적힌 출처를 따릅니다.</p></div>
      <div class="box"><h3>AI 해설</h3><p class="note">준비 중입니다. 해설은 작가의 설명과 구분해 따로 표시하고, 가족 검수 후 공개합니다.</p></div>
    </aside></article></div>`;
  window.scrollTo(0, 0);
}

function authorPage(){
  const a = M.author, talks = M.videos.filter(v => v.group === 'talk');
  $main.innerHTML = `<div class="wrap">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>작가 소개</h1><p>${esc(a.name)} (${esc(a.hanja)}) · 시조시인 · 서예가 · 국문학자</p></div>
    <div class="author">
      <figure style="margin:0" class="hero-calli"><img src="${M.art[0].f}" alt="석야 친필"></figure>
      <div>
        <blockquote class="src">${esc(a.bio)}</blockquote>
        <p class="note">출처: ${esc(a.bio_source.title)} · <a href="#/work/${a.bio_source.blog}">블로그 게시글</a> · <a href="${a.bio_source.url}" target="_blank" rel="noopener">출판사 원문</a><br>
        2022년 출판 당시 소개입니다. 등단·수상·전시 이력과 이후 출간 도서는 원본 이력서로 확인한 뒤 연보로 보완합니다.</p>
        <p><a class="btn" href="#/books">저서 보기</a> &nbsp; <a class="btn ghost" href="#/hall/about">석야를 말하다 (평론)</a></p>
      </div>
    </div>
    <section class="block"><div class="sec-h"><h2>방송·강연으로 만나는 석야</h2><span class="muted" style="font-size:.85rem">다른 채널 영상은 링크로 연결합니다</span></div>
      <div class="vids">${talks.map(vidCard).join('')}</div></section>
  </div>`;
}

function booksPage(){
  const serial = [...new Set(byHall('books').map(p => p.c))].filter(c => c !== '저서표지' && c !== '저서').map(c => [c, byHall('books').filter(p => p.c === c).length]);
  $main.innerHTML = `<div class="wrap">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>저서관</h1><p>블로그에 소개된 책 ${M.books.length}건 · 출판사 소개 기준 저서 23권, 시조집 6권, 창작집 9권(2022)</p></div>
    <section class="block" style="border:0"><div class="sec-h"><h2>책 속 원고 읽기</h2></div>
      <div class="halls">${serial.map(([c,n]) => `<a class="hall" href="#/hall/books?c=${encodeURIComponent(c)}"><span class="cnt">${n}</span><h3>『${esc(c)}』</h3><p>블로그에 연재한 책 원고</p></a>`).join('')}</div></section>
    <section class="block"><div class="sec-h"><h2>책 표지</h2><span class="muted" style="font-size:.85rem">서지 정보(출판사·연도·ISBN) 확인 중</span></div>
      <div class="books">${M.books.map(b => `<a class="book" href="#/work/${b.id}"><span class="cv" ${b.i ? `style="background-image:url('${img(b.i)}')"` : ''}>${b.i ? '' : esc(b.t)}</span>${esc(b.t)}<br><span class="muted">${fmtDate(b.d)} 게시</span></a>`).join('')}</div></section>
  </div>`;
}

function mediaPage(){
  const g = k => M.videos.filter(v => v.group === k);
  const sec = (t, d, arr) => `<section class="block"><div class="sec-h"><h2>${t}</h2><span class="muted" style="font-size:.85rem">${d}</span></div><div class="vids">${arr.map(v => v.type==='audio'?audioCard(v):v.type==='video'?localVidCard(v):vidCard(v)).join('')}</div></section>`;
  $main.innerHTML = `<div class="wrap">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>노래·영상관</h1><p>시가 노래가 되고, 시인이 직접 말하는 기록. 다른 채널의 영상은 해당 채널로 연결됩니다.</p></div>
    ${sec('시가 노래가 되다 · 가족이 만든 노래','석야의 글을 바탕으로 작사·작곡한 노래', g('family'))}
    ${sec('시조와 캘리 · 신웅순이 읽고 쓴 명시조','시조튜브 연재 (다른 시인의 명시조를 석야가 쓰고 읽음)', g('sijotube'))}
    ${sec('석야의 시, 노래와 낭송','가곡·낭송·방송', g('song'))}
    ${sec('방송·강연·인터뷰','', g('talk'))}
  </div>`;
}

function morePage(){
  $main.innerHTML = `<div class="wrap"><div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>전체 전시실</h1><p>블로그 ${IDX.length.toLocaleString()}편을 성격에 따라 나눴습니다.</p></div>
    <div class="halls" style="margin:20px 0 40px">${M.halls.map(h => `<a class="hall" href="${h.id==='books'?'#/books':'#/hall/'+h.id}"><span class="cnt">${h.count}</span><h3>${esc(h.name)}</h3><p>${esc(h.desc)}</p></a>`).join('')}
    <a class="hall" href="#/media"><span class="cnt">${M.videos.length}</span><h3>노래·영상관</h3><p>노래·낭송·방송 영상</p></a></div>
    <div class="tools"><input id="gq" type="search" placeholder="전체 글 검색 (제목·첫 구절)" aria-label="전체 검색"></div><div class="cards" id="gl"></div></div>`;
  const q = document.getElementById('gq');
  q.oninput = () => { const s = q.value.trim(); document.getElementById('gl').innerHTML = s ? IDX.filter(p => (p.t+' '+p.x).includes(s)).slice(0, 90).map(card).join('') : ''; };
}

function guidePage(params = {}){
  const EX = ['어머니를 노래한 시조', '추사 김정희에 관한 글', '고향 서천 이야기', '석야는 어떤 분인가요?', '『시조는 역사를 말한다』는 어떤 책?', '황진이 시조 해설', '손녀 이야기', '최근에 쓴 시조', '2015년에 쓴 수필', '오늘의 시조 하나 추천해줘', '노래로 만든 작품', '소나무'];
  $main.innerHTML = `<div class="wrap guide">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>AI 안내사</h1>
      <p>석야가 블로그에 남긴 글 ${IDX.length.toLocaleString()}편에서 질문에 맞는 작품과 구절을 찾아 안내해 드립니다.</p></div>
    <div class="g-notice">※ AI 안내사의 답변은 한계가 있을 수 있습니다. 등록된 자료에서 찾은 글과 구절을 보여드리는 방식이라 질문을 다르게 이해할 수 있으니, 정확한 내용은 원문에서 확인해 주세요. AI 안내사는 석야 본인이 아닙니다.</div>
    <div class="g-log" id="glog">
      <div class="g-a g-hello"><b>안녕하세요, 석야문학관 안내사입니다.</b>
        <p>작품 제목이나 궁금한 낱말을 넣어 물어봐 주세요. 시조·시서화·산문·연구 글과 책, 노래·영상까지 함께 찾아 드려요.</p>
        <div class="g-ex">${EX.map(e => `<button type="button" class="g-chip" data-q="${esc(e)}">${esc(e)}</button>`).join('')}</div></div>
    </div>
    <form class="g-form" id="gform" autocomplete="off">
      <input id="gin" type="search" enterkeyhint="search" placeholder="예: 어머니를 노래한 시조 있어요?" aria-label="안내사에게 질문">
      <button class="btn" type="submit">묻기</button>
    </form>
    <div class="g-load" id="gload"></div>
  </div>`;
  const $log = document.getElementById('glog'), $in = document.getElementById('gin'), $load = document.getElementById('gload');
  const ready = guideLoad(n => { $load.textContent = n < 1 ? `자료를 펼치는 중… ${Math.round(n*100)}% (처음 한 번만)` : ''; });
  async function askQ(q){
    q = (q || '').trim(); if (!q) return;
    $in.value = '';
    const qd = document.createElement('div'); qd.className = 'g-q'; qd.textContent = q; $log.appendChild(qd);
    const ad = document.createElement('div'); ad.className = 'g-a'; ad.innerHTML = '<p class="muted">자료를 살펴보는 중…</p>'; $log.appendChild(ad);
    ad.scrollIntoView({block:'start', behavior:'smooth'});
    let eng; try { eng = await ready; } catch(e) { ad.innerHTML = '<p>자료를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.</p>'; return; }
    await new Promise(r => setTimeout(r, 30));
    let res; try { res = eng.ask(q); } catch(e) { console.error(e); ad.innerHTML = '<p>질문을 처리하지 못했습니다. 다른 말로 물어봐 주세요.</p>'; return; }
    renderAnswer(ad, res, q, askQ);
    qd.scrollIntoView({block:'start', behavior:'smooth'});
  }
  document.getElementById('gform').onsubmit = e => { e.preventDefault(); askQ($in.value); };
  $log.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) { e.preventDefault(); askQ(b.dataset.q); } });
  if (params.q) askQ(params.q);
}

let guideEngine = null;
function guideLoad(onProg){
  if (guideEngine) { onProg(1); return Promise.resolve(guideEngine); }
  const keys = [...new Set(IDX.map(p => `${p.h}_${p.k}`))];
  let done = 0; onProg(0);
  return Promise.all(keys.map(k => loadChunk(k).then(v => { done++; onProg(done / keys.length); return v; }))).then(() => {
    const T = window.SEOKYA_TEXT, KEY = {}; for (const p of IDX) KEY[p.id] = `${p.h}_${p.k}`;
    guideEngine = SeokyaGuide.createEngine(IDX, M, id => { const c = T[KEY[id]]; return c && c[id] ? c[id].text : ''; });
    onProg(1); return guideEngine;
  });
}

function gMark(s, forms){
  let h = esc(s);
  const fs = [...new Set((forms || []).filter(f => f && f.length > 1))].sort((a, b) => b.length - a.length).map(f => esc(f).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (fs.length) h = h.replace(new RegExp('(' + fs.join('|') + ')', 'g'), '<mark>$1</mark>');
  return h;
}

function renderAnswer(ad, res, q, askQ){
  const HN = SeokyaGuide.HALL_NAME;
  const st = { n: 6, hall: '' };
  const cardsHtml = res.cards.map(c => {
    if (c.type === 'bio') { const a = c.author; return `<div class="g-card g-bio"><h4>${esc(a.name)} <span class="muted">${esc(a.hanja || '')}</span></h4><p>${esc(a.bio)}</p>
      <p class="note">출처: ${esc(a.bio_source?.title || '')}${a.bio_source?.blog ? ` · <a href="#/work/${a.bio_source.blog}">블로그 게시글</a>` : ''}</p>
      <p><a class="btn ghost" href="#/author">작가 소개 페이지</a> <a class="btn ghost" href="#/hall/about">석야를 말하다</a></p></div>`; }
    if (c.type === 'books') return `<div class="g-card"><h4>관련 책</h4><div class="g-books">${c.items.map(b => `<a class="g-book" href="#/work/${b.id}">${b.i ? `<span class="cv" style="background-image:url('${img(b.i)}')"></span>` : ''}<span>${esc(b.t)}</span></a>`).join('')}</div>${c.all ? '<p><a href="#/books">저서관 전체 보기</a></p>' : ''}</div>`;
    if (c.type === 'videos') return `<div class="g-card"><h4>노래·영상</h4><div class="vids">${c.items.map(v => v.type === 'audio' ? audioCard(v) : v.type === 'video' ? localVidCard(v) : vidCard(v)).join('')}</div><p><a href="#/media">노래·영상관 전체 보기</a></p></div>`;
    return '';
  }).join('');
  function list(){
    const arr = st.hall ? res.results.filter(r => r.p.h === st.hall) : res.results;
    const sn = p => res.snip ? res.snip(p) : guideEngine.snippet(p, [], p.h);
    const items = arr.slice(0, st.n).map(r => {
      const p = r.p, s = sn(p), full = res.mode === 'pick' && r === res.results[0];
      let lines = s.lines;
      if (full) { const t = guideEngine.snippet(p, [], p.h, 18); lines = t.lines; }
      return `<div class="g-res${r.exact ? ' exact' : ''}">
        <a class="g-t" href="#/work/${p.id}">${esc(p.t)}</a>
        <div class="meta">${esc(HN[p.h] || p.h)} · ${esc(p.c)} · ${fmtDate(p.d)} · <a href="${BLOG}${p.id}" target="_blank" rel="noopener">블로그 원문</a></div>
        ${lines.length ? `<div class="g-snip${['sijo','seohwa'].includes(p.h) ? ' poem' : ''}">${lines.map(l => gMark(l, s.forms)).join('<br>')}</div>` : ''}
        ${full ? `<p><a class="btn" href="#/work/${p.id}">전문 읽기</a></p>` : ''}</div>`;
    }).join('');
    const more = arr.length > st.n ? `<button type="button" class="btn ghost g-more">${Math.min(6, arr.length - st.n)}편 더 보기 (남은 ${(arr.length - st.n).toLocaleString()}편)</button>` : '';
    return items + more;
  }
  const cardsTop = res.intent.bio || res.intent.media || res.intent.books || !res.results.length;
  const hb = Object.entries(res.byHall || {}).sort((a, b) => b[1] - a[1]);
  const chips = hb.length > 1 ? `<div class="g-chips"><button type="button" class="g-chip on" data-h="">전체 ${res.results.length.toLocaleString()}</button>${hb.map(([h, n]) => `<button type="button" class="g-chip" data-h="${h}">${esc(HN[h] || h)} ${n}</button>`).join('')}</div>` : '';
  const heads = (res.groups || []).map(g => g.head);
  const follow = heads.length ? [heads.join(' ') + ' 시조', heads.join(' ') + ' 그림', heads.join(' ') + ' 최근 글', heads.join(' ') + ' 처음 쓴 글'].filter(x => x.trim() !== q.trim()) : [];
  ad.innerHTML = `${res.headline ? `<p class="g-head">${esc(res.headline)}</p>` : ''}${res.sub.map(s => `<p class="g-sub">${esc(s)}</p>`).join('')}
    ${cardsTop ? cardsHtml : ''}${res.results.length ? chips + `<div class="g-list">${list()}</div>` : ''}${cardsTop ? '' : (cardsHtml ? `<p class="g-sub" style="margin-top:14px">함께 볼 만한 자료</p>` + cardsHtml : '')}
    ${!res.results.length && !res.cards.length ? `<div class="g-ex">${['어머니', '고향', '추사', '시조 하나 추천해줘'].map(e => `<button type="button" class="g-chip" data-q="${e}">${e}</button>`).join('')}</div>` : ''}
    ${follow.length && res.results.length ? `<div class="g-follow"><span class="muted">이어서 물어보기</span>${follow.map(f => `<button type="button" class="g-chip" data-q="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}
    <p class="g-disc">※ AI 안내사의 답변은 한계가 있을 수 있습니다. 정확한 내용은 원문에서 확인해 주세요.</p>`;
  const $l = ad.querySelector('.g-list');
  ad.addEventListener('click', e => {
    const m = e.target.closest('.g-more'); if (m) { st.n += 6; $l.innerHTML = list(); return; }
    const c = e.target.closest('[data-h]'); if (c) { st.hall = c.dataset.h; st.n = 6; ad.querySelectorAll('[data-h]').forEach(x => x.classList.toggle('on', x === c)); $l.innerHTML = list(); }
  });
}
function notFound(){ $main.innerHTML = `<div class="wrap loading">찾는 페이지가 없습니다. <a href="#/">홈으로</a></div>`; }

function route(){
  const hash = location.hash.slice(1) || '/';
  const [p, qs] = hash.split('?'); const params = Object.fromEntries(new URLSearchParams(qs || ''));
  const seg = p.split('/').filter(Boolean);
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + p));
  document.getElementById('nav').classList.remove('open');
  if (!seg.length) home();
  else if (seg[0] === 'hall') hallPage(seg[1], params);
  else if (seg[0] === 'work') workPage(seg[1]);
  else if (seg[0] === 'author') authorPage();
  else if (seg[0] === 'books') booksPage();
  else if (seg[0] === 'media') mediaPage();
  else if (seg[0] === 'more') morePage();
  else if (seg[0] === 'guide') guidePage(params);
  else notFound();
  if (seg[0] !== 'work') window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
