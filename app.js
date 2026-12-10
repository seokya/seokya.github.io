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
function audioCard(v){
  return `<div class="audio-card"><span class="tag">AI 음악</span><b>${esc(v.title)}</b>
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
      <div class="vids">${fam.map(v => v.type==='audio' ? audioCard(v) : vidCard(v)).join('')}${tube.map(vidCard).join('')}</div></section>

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
  const sec = (t, d, arr) => `<section class="block"><div class="sec-h"><h2>${t}</h2><span class="muted" style="font-size:.85rem">${d}</span></div><div class="vids">${arr.map(v => v.type==='audio'?audioCard(v):vidCard(v)).join('')}</div></section>`;
  $main.innerHTML = `<div class="wrap">
    <div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>노래·영상관</h1><p>시가 노래가 되고, 시인이 직접 말하는 기록. 다른 채널의 영상은 해당 채널로 연결됩니다.</p></div>
    ${sec('시가 노래가 되다 · 가족이 만든 노래','석야의 글을 가사로 다듬어 AI로 만든 노래 (AI 사용 표시)', g('family'))}
    ${sec('시조와 캘리 · 신웅순이 읽고 쓴 명시조','시조튜브 연재 (다른 시인의 명시조를 석야가 쓰고 읽음)', g('sijotube'))}
    ${sec('석야의 시, 노래와 낭송','가곡·낭송·방송', g('song'))}
    ${sec('방송·강연·인터뷰','', g('talk'))}
  </div>`;
}

function morePage(){
  $main.innerHTML = `<div class="wrap"><div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>전체 전시실</h1><p>블로그 ${IDX.length.toLocaleString()}편을 성격에 따라 나눴습니다.</p></div>
    <div class="halls" style="margin:20px 0 40px">${M.halls.map(h => `<a class="hall" href="${h.id==='books'?'#/books':'#/hall/'+h.id}"><span class="cnt">${h.count}</span><h3>${esc(h.name)}</h3><p>${esc(h.desc)}</p></a>`).join('')}
    <a class="hall" href="#/media"><span class="cnt">${M.videos.length}</span><h3>노래·영상관</h3><p>유튜브·AI 음악</p></a></div>
    <div class="tools"><input id="gq" type="search" placeholder="전체 글 검색 (제목·첫 구절)" aria-label="전체 검색"></div><div class="cards" id="gl"></div></div>`;
  const q = document.getElementById('gq');
  q.oninput = () => { const s = q.value.trim(); document.getElementById('gl').innerHTML = s ? IDX.filter(p => (p.t+' '+p.x).includes(s)).slice(0, 90).map(card).join('') : ''; };
}

function guidePage(){
  $main.innerHTML = `<div class="wrap"><div class="page-h"><div class="crumb"><a href="#/">홈</a></div><h1>AI 문학 안내사</h1><p>준비 중입니다.</p></div>
    <div class="author"><div class="box" style="background:var(--card);border:1px solid var(--line);padding:22px;border-radius:6px">
      <h3>이렇게 만들 예정입니다</h3>
      <p>공개를 승인한 작품과 저서 자료만 모아 Google NotebookLM에 올리고, 이곳에서 그 링크로 연결합니다. AI 안내사는 석야 본인이 아니며, 자료에 근거해 작품과 출처를 안내합니다. 자료에서 확인되지 않는 내용은 "현재 등록된 자료에서는 확인되지 않습니다"라고 답합니다.</p></div>
      <div><h3>이런 질문을 할 수 있게 됩니다</h3><ul>
        <li>어머니를 주제로 한 시조와 수록 지면을 알려줘</li><li>「탑」은 어떤 시조이고 노래로도 있나요?</li>
        <li>『시조는 역사를 말한다』는 어떤 책인가요?</li><li>석야가 쓴 고시조 해설 중 황진이 작품은?</li></ul>
        <p class="note">AI 버튼을 누르면 외부 서비스(NotebookLM)로 이동한다는 것을 분명히 표시합니다.</p></div></div></div>`;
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
  else if (seg[0] === 'guide') guidePage();
  else notFound();
  if (seg[0] !== 'work') window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
