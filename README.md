# Cloud & DevOps portfolio

AWS 클라우드·DevOps·인프라 엔지니어를 지망하는 강지찬의 개인 소개 페이지입니다.

## 기술 구성

- SolidJS 2 + Vite 8 (정적 빌드)
- Pretendard, Paperlogy (눈누 CDN)
- 0build CSS 디자인 시스템
- 반응형 레이아웃, 기술 스택·프로젝트 필터

## 로컬 실행

Node.js 22.12 이상이 필요합니다. Git Bash에서:

```bash
npm install
npm run dev
```

빌드 및 미리보기:

```bash
npm run build
npm run preview
```

빌드 산출물은 `dist/`에 만들어집니다. `dist/`와 `node_modules/`는 Git에 커밋하지 않습니다.

## GitHub Pages 자동 배포

`.github/workflows/dist.yml`은 `main`에 push하거나 Actions에서 수동 실행할 때:

1. Node.js 24에서 `npm install` 및 `npm run build` 실행
2. `dist/`를 Pages artifact로 업로드
3. `github-pages` 환경에 자동 배포

최초 한 번 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정해야 할 수 있습니다.

현재 저장소는 lockfile이 없어서 Actions에서 `npm install`을 사용합니다. 이후 로컬에서 `npm install`로 생성된 `package-lock.json`을 커밋하면 `npm ci`로 전환해 재현성을 높일 수 있습니다.
