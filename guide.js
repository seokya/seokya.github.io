/* 석야문학관 AI 안내사 (검색형, 외부 AI 서비스 없이 브라우저 안에서 동작)
   질문을 낱말로 나누고(조사·질문 어미 제거), 비슷한 말을 넓혀
   블로그 글 전체에서 관련 글과 문장을 찾아 안내한다. 답을 지어내지 않는다. */
(function (root) {
  'use strict';

  const HALL_HINT = [
    [/^(시조|시|시편|시조시|현대시조|단시조|연시조|사설시조|시조집|시집)$/, 'sijo'],
    [/^(그림|서예|글씨|캘리|캘리그라피|시서화|서화|묵화|수묵화|문인화|한국화|붓글씨|작품전|전시회)$/, 'seohwa'],
    [/^(수필|산문|소설|자전적소설|동화|에세이|이야기|살아가는이야기)$/, 'prose'],
    [/^(책|저서|저술|시조집|수필집|평론집|동화집|출간|출판|펴낸책)$/, 'books'],
    [/^(평론|논문|연구|해설|강의|비평|이론|창작론|시조론|고시조)$/, 'study'],
    [/^(답사|여행|유적|서원|정자|기행|문화유산|유적지)$/, 'travel'],
    [/^(정가|시조창|악보|가곡|창)$/, 'music'],
    [/^(금석문|유묵|옛그림|옛글씨|비문|탁본)$/, 'heritage'],
    [/^(영상|유튜브|동영상|방송|강연|인터뷰|노래|음악|낭송)$/, 'media'],
  ];

  // 비슷한 말 묶음 (앞이 대표어)
  const SYN = [
    ['어머니', '엄마', '어머님', '모친', '어미'],
    ['아버지', '아빠', '아버님', '부친', '아비'],
    ['아내', '집사람', '안사람', '부인', '마누라'],
    ['남편', '신랑'],
    ['딸', '딸아이', '여식'],
    ['아들', '아들놈'],
    ['손자', '손녀', '손주'],
    ['할머니', '할매', '조모'],
    ['할아버지', '조부'],
    ['형제', '형님', '동생', '누님', '누나'],
    ['고향', '서천', '한산', '고향집', '옛집'],
    ['추사', '김정희', '완당', '추사체'],
    ['황진이', '진이', '명월'],
    ['윤선도', '고산', '어부사시사'],
    ['정철', '송강'],
    ['이황', '퇴계'],
    ['이이', '율곡'],
    ['정몽주', '포은'],
    ['김삿갓', '김병연'],
    ['봄', '봄날', '춘삼월', '꽃샘'],
    ['여름', '한여름', '장마'],
    ['가을', '가을날', '단풍', '낙엽'],
    ['겨울', '한겨울', '눈보라', '눈발', '설경'],
    ['그리움', '그리워', '그립', '그리운', '보고싶'],
    ['사랑', '연모', '연정'],
    ['이별', '헤어지', '헤어진', '작별'],
    ['죽음', '죽어', '세상을 떠', '타계', '별세', '영면'],
    ['나이', '노년', '늙', '희수', '고희', '칠순', '팔순'],
    ['바다', '파도', '해조음', '물결', '갯벌'],
    ['강', '강물', '강가', '강변'],
    ['산', '산길', '산사', '산마루'],
    ['소나무', '솔', '노송', '송림', '솔숲'],
    ['꽃', '매화', '동백', '진달래', '국화', '목련', '벚꽃'],
    ['달', '달빛', '보름달', '초승달', '그믐달'],
    ['비', '빗소리', '부슬비', '소나기', '가랑비'],
    ['눈', '첫눈', '함박눈', '눈발'],
    ['술', '막걸리', '소주', '술잔'],
    ['차', '찻잔', '다도', '녹차'],
    ['절', '사찰', '산사', '암자'],
    ['학교', '교실', '제자', '학생', '교단'],
    ['교수', '중부대', '중부대학교', '강단'],
    ['전쟁', '6.25', '육이오', '피란', '피난'],
    ['어린시절', '어릴 적', '어린 시절', '유년', '어렸을'],
    ['시조창', '정가', '창'],
    ['서예', '붓글씨', '서체', '필법', '먹'],
    ['문학관', '대전문학관'],
  ];

  const JOSA = ['에서는', '으로는', '에게서', '이라는', '이라고', '에게는', '이에요', '이란', '에게', '한테', '에서', '으로', '부터', '까지', '처럼', '보다', '라는', '라고', '이나', '하고', '에는', '께서', '이랑', '랑', '은', '는', '이', '가', '을', '를', '에', '의', '와', '과', '로', '도', '만', '께', '나', '요', '들'];
  const STOP = new Set(['어떤', '무슨', '어느', '뭐', '뭔가', '무엇', '어디', '언제', '누가', '왜', '어떻게', '좀', '좀더', '혹시', '그', '이', '저', '것', '거', '게', '수', '등', '및', '관련', '관련된', '관한', '대한', '대해', '대해서', '관해', '관해서', '대하여', '주제', '주제로', '내용', '글', '글을', '글이', '작품', '작품을', '작품이', '편', '석야', '신웅순', '선생님', '선생', '작가', '시인', '님', '쓴', '쓰신', '지은', '지으신', '만든', '그린', '그리신', '남긴', '올린', '나온', '나오는', '있는', '있던', '같은', '정도', '다른', '모든', '전부', '다', '하나', '한', '두', '몇', '개', '알려', '보여', '찾아', '말해', '소개', '설명', '추천', '해', '해줘', '줘', '주세요', '줄래', '싶어', '싶은', '궁금', '궁금해', '있어', '있나', '있나요', '있어요', '있니', '있을까', '있습니까', '없어', '뭐야', '뭐예요', '뭔가요', '인가요', '인지', '알고', '보고', '읽고', '읽을', '요즘', '최근', '최신', '가장', '제일', '처음', '첫', '마지막', '오래된', '예전', '옛날', '년', '년도', '년대', '때', '쓰셨', '쓰셨어', '했어', '했나요', '하셨', '아무거나', '아무', '하나만', '골라', '골라줘', '랜덤', '오늘', '오늘의', '얼마나', '많이', '몇편', '몇개', '편이나', '누구', '누구야', '누구예요', '분', '어떤분', '어떤사람', '사람', '약력', '이력', '경력', '프로필', '생애', '소개해줘', '노래한', '노래하는', '노래했던', '다룬', '다룬', '담은', '담긴', '그린', '읊은', '쓴글', '쓰여진', '만들어진', '이야', '편이야', '것들', '있을까요', '찾고', '싶어요', '어디야', '어디예요', '어딘가요', '어디인가요', '어디서', '어디에서', '어때요', '어때', '뭐가', '무엇이', '무엇을', '뭘', '좋은', '대표적인', '대표작', '유명한']);
  const ASK_END = /(이야|이니|니$|줘|줘요|주세요|줄래|해요|나요|까요|가요|어요|아요|니까|습니까|있어|없어|뭐야|일까|했어|썼어|싶어|어때|있니|인가|인지|예요|이에요|던가|었나|았나|셨나|셨어|세요)$/;

  const HALL_NAME = { sijo: '시조·시관', seohwa: '시서화관', prose: '산문관', books: '저서관', study: '시조 연구·평론관', music: '시조창·정가', heritage: '옛 글씨·그림 이야기', travel: '문화유산 답사', about: '석야를 말하다', video: '영상 기록', media: '노래·영상관' };

  function stripJosa(w) {
    for (const j of JOSA) if (w.length - j.length >= 2 && w.endsWith(j)) return w.slice(0, -j.length);
    return w;
  }
  function jo(word, withB, noB) { const ch = String(word).replace(/[^가-힣]/g, '').slice(-1); if (!ch) return withB; const code = ch.charCodeAt(0) - 0xAC00; return code % 28 ? withB : noB; }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function parse(q) {
    const raw = String(q || '').trim();
    const intent = { raw, halls: [], year: null, decade: null, sort: null, count: false, bio: false, random: false, media: false, books: false, quoted: [] };
    let s = raw.replace(/[?？!！.。,，~]+/g, ' ');
    // 「」『』"" 로 감싼 말은 한 덩어리로
    s = s.replace(/[「『"“'‘]([^」』"”'’]{1,40})[」』"”'’]/g, (m, a) => { intent.quoted.push(a.trim()); return ' '; });
    const dec = s.match(/((?:19|20)\d)0\s*년대/); if (dec) { intent.decade = +dec[1] * 10; s = s.replace(dec[0], ' '); }
    const yr = s.match(/((?:19|20)\d{2})\s*(년도?|년)?(에는|에|의|부터|까지|쯤)?/); if (yr) { intent.year = yr[1]; s = s.replace(yr[0], ' '); }
    if (/최근|최신|요즘|요새|새로|근래|요즈음/.test(s)) intent.sort = 'new';
    if (/처음|가장\s*오래|제일\s*오래|맨\s*처음|첫\s*(글|작품|시조)|옛날\s*글|초기/.test(s)) intent.sort = 'old';
    if (/몇\s*(편|개|권|번)|얼마나\s*(많|있)|개수|총\s*몇/.test(s)) { intent.count = true; s = s.replace(/(총\s*)?몇\s*(편|개|권|번)\S*/g, ' ').replace(/얼마나\s*\S*/g, ' '); }
    if (/누구|어떤\s*분|어떤\s*사람|약력|이력|경력|프로필|생애|태어|출생|학력|등단|어떤\s*삶|고향이\s*어디|출신/.test(s)) intent.bio = true;
    if (/추천|아무거나|아무\s*(글|시|시조|작품)|하나\s*(골라|만|보여)|랜덤|오늘의/.test(s)) intent.random = true;
    const words = s.split(/\s+/).map(w => w.trim()).filter(Boolean);
    const terms = [];
    for (let w of words) {
      w = w.replace(/^[(（\[]+|[)）\]]+$/g, '');
      if (!w) continue;
      let base = stripJosa(w);
      if (w.length === 1 && JOSA.includes(w)) continue;
      { const vr = /(하는|하던|했던|하신|하며|하고|했다|한다|하다|하네|하여|해서|하)$/; const v = w.replace(vr, ''); if (v !== w && v.length >= 2) base = v; }
      if (base !== w && SYN.some(g => g.includes(w))) base = w;
      intent.rawOf = intent.rawOf || {}; intent.rawOf[base] = w;
      const hint = HALL_HINT.find(([re]) => re.test(w) || re.test(base));
      if (hint) { if (hint[1] === 'media') intent.media = true; else if (hint[1] === 'books') intent.books = true; if (!intent.halls.includes(hint[1])) intent.halls.push(hint[1]); continue; }
      if (STOP.has(w) || STOP.has(base)) continue;
      if (ASK_END.test(w) && w.length <= 6 && !SYN.some(g => g.includes(base))) continue;
      if (/^\d+$/.test(base)) continue;
      terms.push(base);
    }
    for (const qt of intent.quoted) terms.unshift(qt);
    // 중복 제거
    const seen = new Set(); const uniq = [];
    for (const t of terms) if (!seen.has(t)) { seen.add(t); uniq.push(t); }
    intent.terms = uniq;
    return intent;
  }

  function expand(term) {
    const g = SYN.find(g => g.includes(term));
    const forms = g ? [term, ...g.filter(x => x !== term)] : [term];
    return { head: term, forms, syn: g ? forms.slice(1) : [] };
  }

  function countIn(text, form) {
    if (!text) return 0;
    if (form.length === 1) {
      const re = new RegExp('(^|[\\s"\'「『(<\\[,·])' + escRe(form) + '(?=$|[\\s,.!?」』)>\\]·…]|[은는이가을를에의도와과로만빛])', 'g');
      const m = text.match(re); return m ? m.length : 0;
    }
    let n = 0, i = text.indexOf(form);
    while (i !== -1) { n++; if (n > 60) break; i = text.indexOf(form, i + form.length); }
    return n;
  }

  function createEngine(IDX, META, getText) {
    const N = IDX.length;
    let avgLen = 0;
    function lens() { if (avgLen) return avgLen; let s = 0, c = 0; for (const p of IDX) { const t = getText(p.id); if (t) { s += t.length; c++; } } avgLen = c ? s / c : 800; return avgLen; }

    function scoreGroups(groups, pool) {
      const L = lens();
      const res = [];
      const df = groups.map(() => 0);
      const rows = [];
      for (const p of pool) {
        const body = getText(p.id) || '';
        const head = p.t || '', cat = p.c || '', ex = p.x || '';
        const hits = [];
        let any = false;
        for (let gi = 0; gi < groups.length; gi++) {
          const g = groups[gi];
          let tf = 0, tHit = 0, cHit = 0;
          for (let fi = 0; fi < g.forms.length; fi++) {
            const f = g.forms[fi]; const w = fi === 0 ? 1 : 0.8;
            if (f.length === 1 ? countIn(head, f) : head.includes(f)) tHit = Math.max(tHit, w);
            if (f.length > 1 && (cat.includes(f) || ex.includes(f))) cHit = Math.max(cHit, w);
            tf += w * countIn(body, f);
          }
          if (tf || tHit || cHit) { any = true; df[gi]++; }
          hits.push({ tf, tHit, cHit });
        }
        if (any) rows.push({ p, hits, len: body.length });
      }
      const idf = df.map(d => Math.log(1 + (N - d + 0.5) / (d + 0.5)));
      const k1 = 1.2, b = 0.6;
      for (const r of rows) {
        let s = 0, cov = 0;
        r.hits.forEach((h, gi) => {
          if (!(h.tf || h.tHit || h.cHit)) return;
          cov++;
          const bm = h.tf ? (h.tf * (k1 + 1)) / (h.tf + k1 * (1 - b + b * (r.len || L) / L)) : 0;
          s += idf[gi] * (bm + 2.6 * h.tHit + 0.8 * h.cHit);
        });
        const full = cov === groups.length;
        s *= (1 + 0.35 * (cov - 1)) * (full ? 1.25 : 1);
        r.score = s; r.cov = cov; r.full = full;
        res.push(r);
      }
      return { rows: res, df };
    }

    function phraseBonus(rows, raw) {
      const ph = raw.replace(/[?？!！.,]/g, ' ').split(/\s+/).filter(w => w.length >= 2);
      if (ph.length < 2) return;
      const pairs = [];
      for (let i = 0; i < ph.length - 1; i++) pairs.push(stripJosa(ph[i]) + ' ' + ph[i + 1]);
      for (const r of rows) {
        const body = getText(r.p.id) || '';
        for (const pr of pairs) if (body.includes(pr) || r.p.t.includes(pr)) r.score *= 1.3;
      }
    }

    function snippet(p, groups, hall, max) {
      const body = (getText(p.id) || '').replace(/\[(이미지|영상)[^\]]*\]/g, '').replace(/\r/g, '');
      const forms = groups.flatMap(g => g.forms).filter(Boolean);
      if (!body.trim()) return { lines: p.x ? [p.x] : [], forms };
      const lines = body.split('\n').map(l => l.replace(/\s+/g, ' ').trim());
      let best = -1, bestScore = 0;
      const nz = s => s.replace(/[^가-힣0-9a-zA-Z]/g, '');
      const tt = nz(p.t || '');
      const isHead = l => l.length < 40 && (/신\s?웅\s?순|^석야|석야\s*$/.test(l) || (tt && nz(l) && tt.includes(nz(l))));
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i]; if (!l || isHead(l)) continue;
        let sc = 0, distinct = 0;
        for (const g of groups) { let c = 0; for (const f of g.forms) c += countIn(l, f); if (c) { distinct++; sc += c; } }
        sc = distinct * 3 + Math.min(sc, 4);
        if (sc > bestScore) { bestScore = sc; best = i; }
      }
      const nonEmpty = lines.filter(Boolean);
      const poem = hall === 'sijo' || (hall === 'seohwa' && body.length < 900);
      if (best < 0) {
        // 질문 낱말이 본문에 없으면 첫 구절
        let start = nonEmpty.findIndex(l => !isHead(l));
        if (max) { const s0 = Math.max(start, 0); const blk = []; for (let i = lines.indexOf(nonEmpty[s0]); i >= 0 && i < lines.length && blk.length < max; i++) { const v = lines[i] ? cut(lines[i], 140) : ''; if (v || (blk.length && blk.at(-1))) blk.push(v); } while (blk.length && !blk.at(-1)) blk.pop(); return { lines: blk, forms }; }
        return { lines: nonEmpty.slice(Math.max(start, 0), Math.max(start, 0) + (poem ? 4 : 2)).map(l => cut(l, 140)), forms };
      }
      if (poem) {
        let a = best, out = [];
        while (a > 0 && lines[a - 1] && best - a < 2) a--;
        for (let i = a; i < lines.length && out.length < 5; i++) { if (!lines[i]) { if (out.length >= 3) break; continue; } out.push(cut(lines[i], 120)); }
        return { lines: out, forms };
      }
      const l = lines[best];
      let ctx = [around(l, forms, 150)];
      const nxt = lines.slice(best + 1).find(Boolean);
      if (l.length < 60 && nxt) ctx.push(cut(nxt, 110));
      return { lines: ctx, forms };
    }
    function cut(s, n) { return s.length > n ? s.slice(0, n) + '…' : s; }
    function around(s, forms, n) {
      if (s.length <= n) return s;
      let i = -1; for (const f of forms) { const k = s.indexOf(f); if (k !== -1 && (i === -1 || k < i)) i = k; }
      if (i < 0) return cut(s, n);
      const a = Math.max(0, i - Math.floor(n / 3));
      return (a > 0 ? '…' : '') + s.slice(a, a + n) + (a + n < s.length ? '…' : '');
    }

    function yearOK(p, it) {
      if (it.year) return p.d && p.d.startsWith(it.year);
      if (it.decade) { const y = +(p.d || '0').slice(0, 4); return y >= it.decade && y < it.decade + 10; }
      return true;
    }

    function ask(question) {
      const it = parse(question);
      const out = { intent: it, cards: [], results: [], notes: [], headline: '', sub: [] };
      const contentHalls = it.halls.filter(h => !['media', 'books'].includes(h) || h === 'books');
      let pool = IDX.filter(p => yearOK(p, it));
      const hallPool = contentHalls.length ? pool.filter(p => contentHalls.includes(p.h)) : pool;

      // 작가 소개
      if (it.bio && META.author) out.cards.push({ type: 'bio', author: META.author });

      // 책 제목 / 영상 제목 직접 맞추기
      const termStr = it.terms.join(' ');
      if (it.terms.length) {
        const bk = (META.books || []).filter(b => it.terms.some(t => t.length >= 2 && b.t.replace(/\s/g, '').includes(t.replace(/\s/g, ''))));
        if (bk.length) out.cards.push({ type: 'books', items: bk.slice(0, 6) });
        const vd = (META.videos || []).filter(v => it.terms.some(t => t.length >= 2 && (v.title + ' ' + (v.note || '')).includes(t)));
        if (vd.length) out.cards.push({ type: 'videos', items: vd.slice(0, 6) });
      }
      if (it.books && !it.terms.length) out.cards.push({ type: 'books', items: (META.books || []).slice(0, 12), all: true });
      if (it.media && !out.cards.some(c => c.type === 'videos')) out.cards.push({ type: 'videos', items: (META.videos || []).slice(0, it.terms.length ? 4 : 8), all: true });

      // 낱말이 없을 때
      if (!it.terms.length) {
        if (it.random) {
          const base = (hallPool.length ? hallPool : IDX.filter(p => p.h === 'sijo')).filter(p => (getText(p.id) || '').length > 40);
          const pick = base.length ? base[Math.floor(Math.random() * base.length)] : null;
          if (pick) { out.headline = `${HALL_NAME[pick.h] || ''}에서 한 편을 골라 드릴게요.`; out.results = [{ p: pick, snip: snippet(pick, [], pick.h), full: true }]; out.mode = 'pick'; }
          return out;
        }
        if (it.bio) { out.headline = '석야 신웅순 선생님을 소개해 드릴게요.'; out.sub.push('아래 소개는 출판사 책 소개(2022)를 옮긴 것이고, 더 자세한 내용은 작가 소개 페이지와 「석야를 말하다」 전시실에서 볼 수 있어요.'); return out; }
        if ((it.media || it.books) && !it.count && !it.year && !it.decade && it.halls.every(h => h === 'media' || h === 'books')) { out.headline = it.media ? `노래·영상관의 기록 ${(META.videos || []).length}건 가운데 일부를 보여드릴게요.` : `저서관의 책 표지 ${(META.books || []).length}건 가운데 일부를 보여드릴게요.`; return out; }
        if (it.count || it.halls.length || it.year || it.decade || it.sort) {
          const list = hallPool.slice().sort((a, b) => it.sort === 'old' ? (a.d < b.d ? -1 : a.d > b.d ? 1 : 0) : (b.d < a.d ? -1 : b.d > a.d ? 1 : 0));
          out.total = list.length; out.byHall = countBy(list);
          const scope = [it.year ? it.year + '년' : it.decade ? it.decade + '년대' : '', contentHalls.map(h => HALL_NAME[h]).join('·')].filter(Boolean).join(' ');
          out.headline = list.length ? `${scope ? scope + ' ' : ''}글은 모두 ${list.length.toLocaleString()}편이에요.` : '현재 등록된 자료에서는 확인되지 않습니다.';
          if (list.length) out.sub.push(it.sort === 'old' ? '가장 오래된 글부터 보여드릴게요.' : '가장 최근 글부터 보여드릴게요.');
          out.results = list.map(p => ({ p }));
          out.lazySnip = true;
          return out;
        }
        if (!out.cards.length) out.headline = '궁금한 작품 제목이나 낱말(예: 어머니, 고향, 소나무, 추사)을 넣어 물어봐 주세요.';
        return out;
      }

      // 낱말 확장 + 자료에 없는 낱말은 끝을 줄여 다시 찾기
      const terms2 = it.terms.map(t => { const r = (it.rawOf || {})[t]; return (r && r !== t && /이$/.test(r) && IDX.some(p => p.t.includes(r))) ? r : t; });
      let groups = [];
      for (const g of terms2.map(expand)) { const m = groups.find(x => x.forms.includes(g.head)); if (m) m.heads.push(g.head); else { g.heads = [g.head]; groups.push(g); } }
      for (const g of groups) {
        if (g.forms.length > 1 || g.head.length < 3) continue;
        const has = f => IDX.some(p => p.t.includes(f)) || IDX.some(p => (getText(p.id) || '').includes(f));
        if (has(g.head)) continue;
        let h = g.head;
        const minLen = Math.max(2, g.head.length - 2, Math.ceil(g.head.length * 0.6));
        while (h.length > minLen) { h = h.slice(0, -1); if (has(h)) { g.forms = [h]; g.trimmed = h; break; } }
      }

      let base = hallPool.length ? hallPool : pool;
      let { rows } = scoreGroups(groups, base);
      let widened = false;
      if (contentHalls.length && rows.filter(r => r.full).length < 3) { const all = scoreGroups(groups, pool).rows; if (all.length > rows.length) { rows = all; widened = true; } }
      phraseBonus(rows, it.raw);
      for (const r of rows) if (['sijo', 'seohwa', 'prose'].includes(r.p.h)) r.score *= 1.15;
      if (contentHalls.length) for (const r of rows) if (contentHalls.includes(r.p.h)) r.score *= 1.6;
      // 제목이 낱말과 똑같으면 맨 앞으로
      const exact = it.quoted.length ? it.quoted : (it.terms.length === 1 ? it.terms : []);
      for (const r of rows) { const t = r.p.t.replace(/[「」『』\s]/g, ''); if (exact.some(e => t === e.replace(/\s/g, '') || t.startsWith(e.replace(/\s/g, '') + '-') || t.startsWith(e.replace(/\s/g, '') + '('))) { r.score *= 4; r.exact = true; } }

      const fullRows = rows.filter(r => r.full);
      let shown = groups.length > 1 && fullRows.length ? fullRows : rows;
      const partial = groups.length > 1 && !fullRows.length && rows.length > 0;
      if (it.sort) shown.sort((a, b) => it.sort === 'old' ? (a.p.d < b.p.d ? -1 : a.p.d > b.p.d ? 1 : 0) : (b.p.d < a.p.d ? -1 : b.p.d > a.p.d ? 1 : 0));
      else shown.sort((a, b) => b.score - a.score || (b.p.d < a.p.d ? -1 : b.p.d > a.p.d ? 1 : 0));
      if (it.random && shown.length) { const top = shown.slice(0, 12); const pick = top[Math.floor(Math.random() * top.length)]; shown = [pick, ...shown.filter(r => r !== pick)]; out.mode = 'pick'; }

      out.groups = groups;
      out.total = shown.length;
      out.byHall = countBy(shown.map(r => r.p));
      out.results = shown.map(r => ({ p: r.p, exact: r.exact }));
      out.snip = (p) => snippet(p, groups, p.h);

      const label = groups.map(g => g.heads.map(h => `「${h}」`).join('·')).join(', ');
      const lastHead = groups.at(-1).heads.at(-1);
      const synNote = groups.filter(g => g.syn.some(s => !g.heads.includes(s))).map(g => `${g.heads.map(h => `「${h}」`).join('·')}${jo(g.heads.at(-1), '은', '는')} ${g.syn.filter(s => !g.heads.includes(s)).slice(0, 3).join('·')} 같은 말도 함께 찾았어요.`).concat(groups.filter(g => g.trimmed).map(g => `「${g.head}」${jo(g.head, '은', '는')} ‘${g.trimmed}’로 넓혀 찾았어요.`));
      const scope = [it.year ? it.year + '년' : it.decade ? it.decade + '년대' : '', contentHalls.length && !widened ? contentHalls.map(h => HALL_NAME[h]).join('·') + '에서' : ''].filter(Boolean).join(' ');
      if (!shown.length) {
        out.headline = '현재 등록된 자료에서는 확인되지 않습니다.';
        out.sub.push(`${label}${jo(lastHead, '이', '가')} 나오는 글을 찾지 못했어요. 낱말을 줄이거나 다른 말로 물어봐 주세요.`);
        return out;
      }
      const exactN = out.results.filter(r => r.exact).length;
      out.headline = `${scope ? scope + ' ' : ''}${label}${groups.length > 1 && !partial ? jo(lastHead, '이', '가') + ' 함께 나오는' : ' 관련'} 글을 ${shown.length.toLocaleString()}편 찾았어요.`;
      out.sub.push(...synNote.map(s => s.replace(/」은 /g, (m) => m)));
      if (partial) out.sub.push('모든 낱말이 함께 나오는 글은 없어서, 일부 낱말이 들어간 글을 보여드려요.');
      if (widened) out.sub.push(`${contentHalls.map(h => HALL_NAME[h]).join('·')}에는 맞는 글이 적어서 다른 전시실까지 넓혀 찾았어요.`);
      if (exactN) out.sub.push(`제목이 ${exact.map(e => `「${e}」`).join(', ')}인 작품도 있어요.`);
      const hb = Object.entries(out.byHall).sort((a, b) => b[1] - a[1]);
      if (hb.length > 1) out.sub.push('전시실별로는 ' + hb.slice(0, 4).map(([h, n]) => `${HALL_NAME[h] || h} ${n}편`).join(', ') + (hb.length > 4 ? ' 등' : '') + '이에요.');
      const ds = shown.map(r => r.p.d).filter(Boolean).sort();
      if (ds.length > 1 && ds[0].slice(0, 4) !== ds.at(-1).slice(0, 4)) out.sub.push(`${ds[0].slice(0, 4)}년부터 ${ds.at(-1).slice(0, 4)}년까지 꾸준히 나와요.`);
      out.sub.push(it.sort === 'new' ? '최근 글부터 보여드릴게요.' : it.sort === 'old' ? '오래된 글부터 보여드릴게요.' : '관련이 깊은 글부터 보여드릴게요.');
      return out;
    }
    function countBy(list) { const o = {}; for (const p of list) o[p.h] = (o[p.h] || 0) + 1; return o; }

    return { ask, parse, snippet };
  }

  root.SeokyaGuide = { createEngine, parse, HALL_NAME };
})(typeof window !== 'undefined' ? window : globalThis);
