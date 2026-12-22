/* 구문의 지도 · 이용 가이드 (표지 아래에 바로 이어서 표시). index.html 끝에서 한 줄로 불러옵니다. */
(() => {
  const css = `
  .gd{max-width:400px;margin:34px auto 30px;color:var(--ink);word-break:keep-all;overflow-wrap:break-word}
  .gd,.gd *{font-family:'Paperlogy','Noto Sans KR',sans-serif;box-sizing:border-box}
  .gd .gt{font-size:24px;font-weight:800;line-height:1.35;margin:0 0 8px}
  .gd p{font-size:15px;line-height:1.7;margin:0}
  .gd .path{list-style:none;margin:18px 0 0;padding:0;border-top:2px solid var(--ink)}
  .gd .path li{display:grid;grid-template-columns:104px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.55}
  .gd .path b{font-weight:800;color:var(--navy)}
  .gd section{margin-top:40px}
  .gd h2{font-size:20px;font-weight:800;line-height:1.4;margin:0 0 6px}
  .gd h3{font-size:16.5px;font-weight:800;line-height:1.45;margin:0 0 4px;display:flex;justify-content:space-between;gap:10px;align-items:baseline}
  .gd h3 span{font-size:13.5px;font-weight:600;color:var(--navy);white-space:nowrap}
  .gd .st{margin-top:24px}
  .gd img{display:block;width:100%;max-width:358px;height:auto;margin:12px auto 0;border-radius:14px;border:1px solid var(--line)}
  .gd dl{margin:12px 0 0;border-top:1px solid var(--line)}
  .gd dl div{padding:13px 0;border-bottom:1px solid var(--line)}
  .gd dt{font-size:15px;font-weight:800;line-height:1.5}
  .gd dd{margin:3px 0 0;font-size:14.5px;line-height:1.65;color:#374151}
  .gd .gvid{display:block;position:relative;width:100%;padding:0;margin-top:14px;border:none;border-radius:14px;overflow:hidden;background:#0f3b4c;cursor:pointer}
  .gd .gvid img{max-width:none;margin:0;border:none;border-radius:0;aspect-ratio:4/3;object-fit:cover}
  .gd .gvid span{position:absolute;left:12px;bottom:12px;background:var(--ink);color:var(--cream);font-size:15px;font-weight:600;padding:10px 16px;border-radius:10px}
  .gd .gstart{display:block;width:100%;margin-top:34px;border:none;background:var(--ink);color:var(--cream);font-size:16px;font-weight:600;padding:15px;border-radius:12px;cursor:pointer}
  .gd button:focus-visible{outline:3px solid var(--teal);outline-offset:2px}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const SIZE = {"b-final": [716, 464], "b-gram": [716, 590], "b-listen": [716, 1106], "b-mon": [716, 230], "b-read": [716, 1360], "b-unitrow": [636, 172], "b-write": [716, 894], "c-final": [716, 464], "c-gram": [716, 528], "c-listen": [716, 1064], "c-mon": [716, 230], "c-read": [716, 1360], "c-unitrow": [636, 172], "c-write": [716, 832]};
  const pic = (n, alt) => { const k = EDITION === 'compass' ? 'c' : 'b', [w, h] = SIZE[k + '-' + n]; return `<img src="assets/guide/${k}-${n}.webp" width="${w}" height="${h}" loading="lazy" alt="${alt}">`; };
  const step = (t, s, p, n, alt) => `<div class="st"><h3>${t}<span>${s}</span></h3><p>${p}</p>${pic(n, alt)}</div>`;
  const qa = (q, a) => `<div><dt>${q}</dt><dd>${a}</dd></div>`;

  function html() {
    const passage = TOC.some(c => c.units.some(u => UNITS[u.id] && UNITS[u.id].RD.some(q => q.passage)));
    const items = (WORLD.items || []).map(x => qa(`${x.ic} ${x.name}`, `${x.eff}<br>Chapter ${+x.ch}의 유닛을 모두 끝내면 얻어요.`)).join('');
    return `<h2 class="gt">한 유닛은 다섯 문장이에요</h2>
    <p>문장을 하나씩 끝낸 다음, 다섯 문장을 섞어 시험을 보면 유닛이 완료돼요.</p>
    <ol class="path">
      <li><b>문장 라운드</b><span>한 문장마다 듣기 ${NEED}회, 문법, 서술형, 독해</span></li>
      <li><b>최종 복습</b><span>다섯 문장을 섞은 15문항, ${CUT * 100}% 이상이면 통과</span></li>
      <li><b>완료</b><span>점수와 학습시간 확인</span></li>
    </ol>

    <section><h2>1. 목차에서 유닛을 골라요</h2>
      <p>챕터를 누르면 유닛이 펼쳐져요. 선생님이 정해 준 유닛을 누르세요. ‘라운드 0/5’는 끝낸 문장 수예요.</p>${pic('unitrow', '목차의 유닛 버튼. 라운드 0/5와 최종 복습 상태가 표시됨')}</section>

    <section><h2>2. 문장 라운드</h2>
      <p>큰 버튼만 따라 누르면 네 단계가 순서대로 이어져요. 틀려도 해설을 보고 다음으로 넘어갑니다.</p>
      ${step('듣기', `${NEED}회`, '1회차는 해석을 먼저 읽고 뜻을 떠올리며 들어요. 2회차는 영어 문장을 보면서 소리 내어 따라 읽어요.', 'listen', '듣기 화면. 영어 문장과 해석 아래에 듣기 버튼이 있음')}
      ${step('문법', `${G_SEC}초`, '빈칸에 알맞은 것을 골라요. 시작하기 전에 화면 아래 학습 노트를 읽어 두면 좋아요.', 'gram', '문법 문제 화면. 두 선택지 중 하나를 고름')}
      ${step('서술형', `${W_SEC}초`, '보기의 단어를 알맞은 형태로 바꿔 써요. 대문자와 소문자는 구분하지 않지만 철자는 정확해야 해요.', 'write', '서술형 문제 화면. 보기 단어를 바꿔 빈칸에 입력')}
      ${step('독해', `${R_SEC}초`, `문장의 요지나 제목 등을 다섯 개 중에서 골라요.${passage ? ` 지문이 나오는 유닛은 ${RP_SEC}초예요.` : ''}`, 'read', '독해 문제 화면. 다섯 선택지 중 하나를 고름')}
    </section>

    <section><h2>3. 최종 복습</h2>
      <p>다섯 문장을 모두 끝내면 열려요. ${CUT * 100}%에 못 미치면 틀린 문제의 해설을 확인한 뒤 다시 볼 수 있어요. 중간에 나가면 처음부터 다시 풀어야 하니 시간이 있을 때 시작하세요.</p>${pic('final', '최종 복습 시작 전 안내 화면')}</section>

    <section><h2>4. 몬스터와 장비</h2>
      <p>유닛마다 몬스터가 한 마리 있어요. 듣기와 문제를 끝낼 때마다 체력이 줄고, 최종 복습을 통과하면 쓰러져요. 챕터의 유닛을 모두 끝내면 봉인석을 얻어요.</p>${pic('mon', '몬스터 체력 표시')}
      ${items ? `<p style="margin-top:20px">아래 장비는 문제를 푸는 중에 쓸 수 있어요. 가진 장비와 사용 횟수는 목차의 ‘가방’에서 확인하세요.</p><dl>${items}</dl>` : ''}</section>

    <section><h2>자주 묻는 질문</h2><dl>
      ${qa('들었는데 횟수가 안 올라가요', '음성이 끝까지 재생돼야 1회로 세요. 중간에 다른 문장으로 넘어가면 세지 않아요.')}
      ${qa('다음 문장이 잠겨 있어요', '지금 문장의 듣기, 문법, 서술형, 독해를 모두 끝내면 열려요.')}
      ${qa('시간이 다 되면 어떻게 되나요?', '그때까지 쓴 답으로 자동 제출돼요.')}
      ${qa('속도를 바꾸거나 해석을 숨기고 싶어요', '듣기 버튼 아래 ‘듣기 설정’에서 바꿀 수 있어요.')}
      ${qa('다른 기기에서도 이어서 할 수 있나요?', '네. 같은 이름, 휴대폰 뒷자리, 반 코드로 들어오면 기록이 이어져요.')}
      ${qa('COMPASS와 BEACON은 어떻게 정해지나요?', 'COMPASS는 기본편, BEACON은 심화편이에요. 반 설정에 따라 자동으로 열려요. 교재와 다르면 담당 선생님께 말해 주세요.')}
    </dl></section>
    <section><h2>오프닝 영상</h2><p>루카스의 항해가 시작되는 이야기예요. 1분 46초예요.</p>
      <button type="button" class="gvid"><img src="assets/video/intro-poster.jpg" width="720" height="1280" loading="lazy" alt=""><span>▶ 오프닝 영상 보기</span></button></section>
    <button type="button" class="gstart">학습 시작하기</button>`;
  }

  const el = document.createElement('div'); el.className = 'gd'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', '이용 가이드');
  $('startBtn').after(el);
  const draw = () => { el.innerHTML = html(); el.querySelector('.gstart').onclick = startLearning;
    el.querySelector('.gvid').onclick = () => { playIntro(() => store.set('prologue', 1)); const m = document.querySelector('.ivid .vmute'); if (m) m.click(); }; };   // 여기서 보면 목차 첫 입장 때 다시 나오지 않음
  const base = setEdition; window.setEdition = ed => { base(ed); draw(); };   // 학생의 편이 정해지면 그 편의 화면으로 다시 그림
  draw();
})();
