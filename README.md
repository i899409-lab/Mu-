# MU& — Brand Introduction

지금 내가 듣고 싶은 소리, MU&  
브랜드 소개 발표 슬라이드 18장

- `index.html` — **세로형 (4:5, 1080×1350)** · 첫 화면. 아래로 스크롤하거나 방향키로 넘김
- `landscape.html` — 가로형 (16:9) 버전

## 보는 법

`index.html`(세로) 또는 `landscape.html`(가로)을 브라우저(크롬 권장)로 열면 바로 발표 화면이 됩니다. 폰트와 로고가 저장소 안에 들어 있어 인터넷이 없어도 똑같이 보여요.

| 동작 | 키 |
|---|---|
| 다음 장 | ↓ → · Space · Enter · 세로형은 스크롤 (가로형은 화면 오른쪽 클릭도 가능) |
| 이전 장 | ↑ ← (가로형은 Backspace · 화면 왼쪽 클릭도 가능) |
| 처음 / 끝 | Home / End |
| 전체 화면 | F |
| 특정 장으로 이동 | 주소 끝에 `#5` 처럼 번호 붙이기 |

## PDF로 저장

크롬에서 `Ctrl/Cmd + P` → 대상 **PDF로 저장** → 여백 **없음**, **배경 그래픽** 체크 → 저장.  
한 장에 슬라이드 하나씩 18쪽으로 저장됩니다.

## 웹 링크로 공유 (GitHub Pages)

저장소 **Settings → Pages → Branch: `main` / `(root)`** 로 저장하면 몇 분 뒤  
`https://i899409-lab.github.io/mu-/` 주소로 열 수 있어요.

## 파일 구성

```
index.html      세로형 슬라이드 내용 (장표마다 <section> 하나)
portrait.css    세로형 디자인 — 맨 위 :root 에 브랜드 컬러
portrait.js     세로형 넘기기·화면 맞춤
landscape.html  가로형 슬라이드 (style.css · deck.js 사용)
assets/      로고(검정·흰색), & 심볼, 폰트
```

## 수정 메모

- 글 수정: `index.html`에서 해당 장표의 `<!-- 03. BRAND INTRODUCTION -->` 같은 주석을 찾아 고치면 됩니다.
- 이미지 넣기: 빗금 상자(`<div class="ph">`)가 이미지 자리예요. 사진을 `assets/`에 넣고 상자를 `<img src="assets/파일명.jpg" style="width:100%;height:100%;object-fit:cover">`로 바꾸면 됩니다.
- 컬러 변경: `style.css` 맨 위 `--white`, `--silver`, `--black`, `--rose` 값만 바꾸면 전체에 반영돼요.
- **(임시)** 표시: 로고 사용 규칙·서체·컬러는 임시안입니다.

## 폰트

- Pretendard (SIL Open Font License)
- Cormorant Garamond (SIL Open Font License)
