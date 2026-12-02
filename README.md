# 콩빌런 계산기 (kong-tools)

콩빌런 | 경제데이터연구소 블로그 글에 붙이는 생활 경제 계산기 모음. GitHub Pages로 공개: https://dragoncherry.github.io/kong-tools/

## 구조
- `index.html` — 계산기 목록 (새 계산기 만들면 여기에 한 줄 추가)
- `assets/kong.css` — 공통 디자인 (브랜드 색, 모바일 우선, 라이트/다크 자동)
- `assets/kong.js` — 공통 도구 `Kong.won`(억·만 원 표기), `Kong.num`, `Kong.manInput`(쉼표·읽어 주기), `Kong.pmt`/`Kong.pv`(원리금균등), `Kong.presetFromUrl`
- `assets/kong-icon.png`, `assets/favicon.png` — 콩빌런 얼굴
- `calc/_template/` — 새 계산기 시작용 뼈대
- `calc/mortgage-limit/` — 주담대 한도 계산기
- `calc/required-income/` — 주담대 필요 연봉 계산기

## 새 계산기 추가
1. `calc/_template`를 `calc/<영문-이름>`으로 복사
2. 제목·설명·입력칸·`calc()`만 바꾸기 (스타일은 공통 클래스 `kv-*`만 사용)
3. `index.html` 목록에 추가, 블로그 글에는 `https://dragoncherry.github.io/kong-tools/calc/<이름>/` 링크 버튼
4. 블로그 숫자와 같은 기본값으로 열려면 주소 뒤에 `?rate=5&region=reg` 처럼 붙이기

## 원칙
- 외부 서버로 아무것도 보내지 않음 (계산은 모두 브라우저 안에서)
- 입력한 연봉 같은 값은 주소창에 쓰지 않음
- 기준일·출처·"참고용 계산" 문구를 꼭 넣기
- 360px 폭 휴대폰에서 먼저 확인
