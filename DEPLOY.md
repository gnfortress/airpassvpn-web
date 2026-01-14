# AirPass VPN 웹사이트

## 🎨 완성된 기능

✅ 블루 그라데이션 디자인  
✅ 반응형 레이아웃  
✅ 로고 적용  
✅ 가격 플랜 (무료/1개월/1년)  
✅ 서버 위치 표시  
✅ 다운로드 모달 ("2025년 1월 출시 예정")  
✅ 연락처 정보 (airpassvpn@gmail.com, 070-8766-1112)  

---

## 🚀 Firebase 호스팅 배포 방법

### 1. Firebase CLI 설치 (처음 한 번만)
```bash
npm install -g firebase-tools
```

### 2. Firebase 로그인
```bash
firebase login
```

### 3. Firebase 프로젝트 ID 설정
`.firebaserc` 파일에서 `your-firebase-project-id`를 실제 Firebase 프로젝트 ID로 변경하세요:
```json
{
  "projects": {
    "default": "실제-프로젝트-id"
  }
}
```

### 4. 배포 명령어
```bash
# 빌드
npm run build

# Firebase 배포
firebase deploy
```

---

## 🛠️ 로컬 개발

### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 열기

### 프로덕션 빌드 미리보기
```bash
npm run build
npm run preview
```

---

## 📁 프로젝트 구조

```
airpass-web/
├── public/
│   └── logo.png              # AirPass VPN 로고
├── src/
│   ├── components/
│   │   ├── Header.jsx        # 헤더 (로고, 네비게이션)
│   │   ├── Hero.jsx          # 메인 섹션
│   │   ├── Features.jsx      # 주요 기능 (4개 카드)
│   │   ├── Servers.jsx       # 서버 위치 (5개 권역)
│   │   ├── Pricing.jsx       # 가격 플랜 (3개)
│   │   ├── Download.jsx      # 앱 다운로드
│   │   ├── Footer.jsx        # 푸터 (연락처)
│   │   └── Modal.jsx         # 출시 예정 모달
│   ├── App.jsx               # 메인 앱 컴포넌트
│   ├── App.css               # 전체 스타일
│   └── main.jsx              # 앱 진입점
├── firebase.json             # Firebase 호스팅 설정
├── .firebaserc               # Firebase 프로젝트 설정
└── package.json              # 프로젝트 의존성
```

---

## 🎯 주요 기능 설명

### 가격 플랜
- **무료 플랜**: ₩0 (1개 서버, 500MB/일, 광고 포함)
- **1개월 플랜**: ₩16,000/월 (0% 절약)
- **1년 플랜**: ₩5,700/월 (60% 절약, +3개월 추가)

### 서버 위치
- 대한민국 🇰🇷
- 일본 🇯🇵
- 미국 🇺🇸
- 유럽 🇪🇺
- 남미 🌎

### 연락처
- 이메일: airpassvpn@gmail.com
- 전화: 070-8766-1112
- 회사: Guardian Net Co., Ltd. (주식회사 가디언넷)

---

## 📝 추가 수정이 필요한 경우

### 1. 가격 변경
`src/components/Pricing.jsx`의 `plans` 배열 수정

### 2. 서버 추가/제거
`src/components/Servers.jsx`의 `servers` 배열 수정

### 3. 색상 테마 변경
`src/App.css`의 `:root` CSS 변수 수정

### 4. 로고 교체
`public/logo.png` 파일 교체

---

## ✨ 특징

- **Vite**: 빠른 빌드 및 개발 서버
- **React**: 컴포넌트 기반 구조
- **반응형**: 모바일/태블릿/데스크톱 모두 지원
- **Firebase Hosting**: 간편한 배포 및 관리
- **블루 그라데이션**: 브랜드 아이덴티티에 맞는 디자인

---

## 🔗 유용한 링크

- [Firebase 콘솔](https://console.firebase.google.com/)
- [Vite 문서](https://vitejs.dev/)
- [React 문서](https://react.dev/)
