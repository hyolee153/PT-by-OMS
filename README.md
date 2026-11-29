# OMS Leadership & Mentoring Platform

OMS 공동체의 리더십 교육 및 동행 멘토링을 통합 관리하기 위한 웹 플랫폼의 1단계 프런트엔드입니다.

## 시작하기

```bash
npm install
npm run dev
```

프로덕션 빌드와 미리보기:

```bash
npm run build
npm run preview
```

## 포함 기능

- 한국어 기반의 반응형 대시보드 및 전체 메뉴 구조
- 관리자/사용자 보기 전환과 각 역할별 대시보드 요약
- 리더십 과정, 교육 일정, 과제·출석, 멘토링, 활동 보고서 메뉴 화면
- 가상 데이터 기반의 일정, 진행 현황, 활동 피드, 멘토 둘러보기
- 안내 토스트, 메뉴 탐색, 목록 검색 등 기본 인터랙션

## 기술 및 배포

React, TypeScript, Vite를 사용합니다. 정적 결과물은 `npm run build`로 `dist/`에 생성되며 Netlify에서 빌드 명령 `npm run build`, 게시 디렉터리 `dist`를 지정해 배포할 수 있습니다. Vite의 SPA 폴백을 위해 `public/_redirects`에 `/* /index.html 200`을 포함합니다.

현재 화면 데이터는 UI 미리보기를 위한 가상 데이터이며 실제 개인정보를 포함하지 않습니다. 향후 Supabase 연동 시 환경 변수와 사용자 인증/역할 기반 접근 제어를 추가할 수 있도록 프런트엔드 화면과 임시 데이터 표현을 분리해 확장할 수 있습니다. 민감한 개인정보는 클라이언트 권한 검사만으로 보호하지 말고 Supabase RLS 및 서버 측 검증을 적용해야 합니다.
