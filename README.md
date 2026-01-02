# Fan Community Blog App

팬 커뮤니티 블로그 애플리케이션입니다.

## 프로젝트 소개

이 프로젝트는 팬 커뮤니티를 위한 블로그 애플리케이션입니다. React와 Vite를 사용하여 구축되었습니다.

원본 디자인은 [Figma](https://www.figma.com/design/ted1H7rC3FBEt6eroEgpZQ/Fan-Community-Blog-App)에서 확인할 수 있습니다.

## 기술 스택

- **React** 18.3.1
- **Vite** 6.3.5
- **React Router DOM** 7.11.0
- **Styled Components** 6.1.19
- **Zustand** 5.0.9
- **Axios** 1.13.2
- **Tailwind CSS** 4.1.12

## 시작하기

### 사전 요구사항

- Node.js (v18 이상 권장)
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

개발 서버가 시작되면 브라우저에서 `http://localhost:5173` (또는 표시된 포트)로 접속할 수 있습니다.

### 빌드

프로덕션 빌드를 생성하려면:

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 프로젝트 구조

```
├── src/
│   ├── app/          # 메인 애플리케이션 컴포넌트
│   ├── api/          # API 설정 및 유틸리티
│   ├── store/        # 상태 관리 (Zustand)
│   └── styles/       # 전역 스타일 및 테마
├── commu-front/      # 커뮤니티 프론트엔드 모듈
└── public/           # 정적 파일
```

## 라이선스

이 프로젝트는 개인 프로젝트입니다.
