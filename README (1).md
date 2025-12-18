# 🎄 Christmas Website - 파일 분리 버전

크리스마스 테마의 반응형 웹사이트 (HTML, CSS, JavaScript 파일 분리)

## 📂 프로젝트 구조

```
christmas-separate/
├── index.html          # 메인 HTML 파일
├── css/
│   └── style.css      # 스타일시트
├── js/
│   └── script.js      # JavaScript 파일
└── README.md          # 이 파일
```

## 🚀 사용 방법

### 1. 전체 폴더 다운로드
- `christmas-separate` 폴더 전체를 다운로드하세요
- 폴더 구조를 그대로 유지해야 합니다!

### 2. 실행 방법

**방법 A: 브라우저에서 직접 열기**
- `index.html` 파일을 더블클릭
- 또는 브라우저로 드래그 앤 드롭

**방법 B: Live Server 사용 (추천)**
1. VS Code에서 폴더 열기
2. `index.html` 우클릭
3. "Open with Live Server" 선택

**방법 C: Python 간이 서버**
```bash
cd christmas-separate
python -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

## 📝 파일 설명

### index.html
- 웹페이지의 구조와 콘텐츠
- CSS와 JavaScript 파일을 연결

### css/style.css
- 모든 스타일 정의
- 색상, 레이아웃, 애니메이션
- 반응형 미디어 쿼리

### js/script.js
- 모든 인터랙티브 기능
- 메뉴 토글, 스크롤 효과
- 눈 내리는 애니메이션
- 갤러리 라이트박스

## 🎨 디자인 가이드

### 색상
- 주색상: 하얀색 (#FFFFFF)
- 와인색: #8B5A5A (톤다운)
- 그린색: #6B8E6F (톤다운)

### 폰트
- Pretendard (CDN)

### 레이아웃
- 완전 반응형 (모바일/태블릿/PC)
- 메인 비주얼은 화면 너비 100%

## ✨ 주요 기능

1. **반응형 네비게이션**
   - 데스크톱: 가로 메뉴
   - 모바일: 햄버거 메뉴

2. **메인 비주얼**
   - 전체 화면 배경 이미지
   - 눈 내리는 애니메이션
   - CTA 버튼

3. **갤러리**
   - 반응형 그리드
   - 호버 효과
   - 클릭 시 라이트박스

4. **연락 폼**
   - 유효성 검사
   - 제출 확인 메시지

5. **스크롤 효과**
   - 부드러운 스크롤
   - 스크롤 진행 표시바
   - 요소 페이드인 애니메이션

## 🛠️ 커스터마이징

### 색상 변경
`css/style.css` 파일의 `:root` 변수 수정:
```css
:root {
    --white: #FFFFFF;
    --wine: #8B5A5A;
    --green: #6B8E6F;
}
```

### 콘텐츠 수정
`index.html` 파일의 텍스트를 원하는 내용으로 변경

### 이미지 변경
- Pexels URL을 다른 이미지 URL로 교체
- 또는 로컬 이미지 파일 사용

## ⚠️ 주의사항

### 폴더 구조 유지 필수!
```
❌ 잘못된 구조:
index.html
style.css
script.js

✅ 올바른 구조:
index.html
css/style.css
js/script.js
```

### 파일 경로
- HTML에서 CSS: `css/style.css`
- HTML에서 JS: `js/script.js`
- 경로를 변경하지 마세요!

## 🌐 브라우저 호환성

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- IE 11 이하 ❌

## 📱 반응형 브레이크포인트

- 데스크톱: 769px 이상
- 태블릿: 481px ~ 768px
- 모바일: 480px 이하

## 🖼️ 이미지 출처

모든 이미지는 [Pexels](https://www.pexels.com/)의 무료 이미지 사용

## 💡 문제 해결

### CSS/JS가 로드되지 않을 때
1. 폴더 구조 확인
2. 파일 이름 확인 (대소문자 구분)
3. Live Server 사용 권장

### 이미지가 안 보일 때
- 인터넷 연결 확인 (외부 이미지 사용 중)

## 📞 문의

질문이나 제안사항이 있으시면 연락 주세요!

---

**Merry Christmas! 🎄✨**

Made with ❤️ for a warm Christmas season
