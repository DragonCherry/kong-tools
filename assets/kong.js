// 콩빌런 계산기 공통 도구. 각 계산기 페이지에서 <script src="../../assets/kong.js"></script> 뒤에 사용.
(function () {
  const K = {};

  // 원 → "6억 2,094만 원" (만 원 단위 반올림)
  K.won = function (v) {
    if (!isFinite(v)) return '-';
    const man = Math.round(v / 1e4);
    if (man <= 0) return '0원';
    const eok = Math.floor(man / 1e4), rest = man % 1e4;
    if (!eok) return rest.toLocaleString('ko-KR') + '만 원';
    return eok + '억' + (rest ? ' ' + rest.toLocaleString('ko-KR') + '만' : '') + ' 원';
  };

  // 입력칸 숫자 읽기 (쉼표 허용)
  K.num = function (el) {
    const v = parseFloat(String(el.value).replace(/[^0-9.]/g, ''));
    return isFinite(v) ? v : 0;
  };

  // 만 원 입력칸: 입력하는 동안 쉼표 넣고, 아래에 "1억 2,000만 원"처럼 읽어 주기
  K.manInput = function (el, echoEl) {
    const fmt = function () {
      const raw = String(el.value).replace(/[^0-9]/g, '');
      el.value = raw ? Number(raw).toLocaleString('ko-KR') : '';
      if (echoEl) echoEl.textContent = raw ? K.won(Number(raw) * 1e4) : '';
    };
    el.addEventListener('input', fmt);
    fmt();
  };

  // 원리금균등: 원금 P, 연금리 r(0.05), n개월 → 월 상환액
  K.pmt = function (P, r, n) {
    const m = r / 12;
    return m === 0 ? P / n : (P * m) / (1 - Math.pow(1 + m, -n));
  };
  // 월 상환액 → 빌릴 수 있는 원금
  K.pv = function (pay, r, n) {
    const m = r / 12;
    return m === 0 ? pay * n : (pay * (1 - Math.pow(1 + m, -n))) / m;
  };

  // 상환 방식별 첫 1년 원리금 (DSR 심사용). method: 'annuity' 원리금균등 · 'equal' 원금균등
  K.yearPay = function (P, r, n, method) {
    if (method === 'equal') return P * (12 / n + (r / 12) * (12 - 66 / n));
    return K.pmt(P, r, n) * 12;
  };
  // 1년 원리금 여유(room) → 빌릴 수 있는 원금
  K.maxLoan = function (room, r, n, method) {
    if (method === 'equal') return room / (12 / n + (r / 12) * (12 - 66 / n));
    return K.pv(room / 12, r, n);
  };
  // 첫 달 상환액
  K.firstMonth = function (P, r, n, method) {
    return method === 'equal' ? P / n + (P * r) / 12 : K.pmt(P, r, n);
  };

  // 주소창 값으로 기본값 채우기 (블로그 글에서 ?rate=5&region=reg 처럼 미리 정한 값으로 열 때).
  // 입력한 연봉 같은 값은 주소창에 다시 쓰지 않음(개인 정보가 링크로 퍼지지 않게).
  K.presetFromUrl = function (form) {
    const p = new URLSearchParams(location.search);
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || !p.has(el.name)) return;
      if (el.type === 'radio') el.checked = el.value === p.get(el.name);
      else if (el.type === 'checkbox') el.checked = p.get(el.name) === '1';
      else el.value = p.get(el.name);
    });
  };

  window.Kong = K;
})();
