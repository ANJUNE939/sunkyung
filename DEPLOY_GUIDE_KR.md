# 선경 Tax Firm — Cloudflare Pages 배포 가이드

이 패키지는 Figma Make에서 나온 React/Vite 원본을 Cloudflare Pages에 배포할 수 있도록 정리한 버전입니다.

## 확인 완료

- 원본 Figma React/Vite 구조 유지
- 잘못된 패키지명(`패키지명@버전`)을 정상 npm 패키지명으로 수정
- `npm install --legacy-peer-deps` 설치 확인
- `npm run build` 빌드 성공 확인
- Cloudflare Pages 배포용 `_headers`, `_redirects` 포함

## Cloudflare Pages 설정값

Cloudflare Pages에서 GitHub 저장소 연결 후 아래처럼 입력하세요.

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: 비워두기
- Node.js version: `22`

환경변수는 없어도 됩니다.

## 초보자용 배포 순서

### 1단계. ZIP 압축 풀기

이 ZIP을 바탕화면에 압축 해제합니다.

예시 폴더명:

`C:\Users\pc\Desktop\sunkyung-tax-firm-cloudflare-react`

### 2단계. GitHub 저장소 만들기

1. GitHub 접속
2. New repository 클릭
3. Repository name: `sunkyung-tax-firm`
4. Public 또는 Private 선택
5. Create repository 클릭

### 3단계. PowerShell로 GitHub에 올리기

아래에서 `깃허브주소` 부분만 본인 저장소 주소로 바꿔서 실행하세요.

```powershell
cd "$env:USERPROFILE\Desktop\sunkyung-tax-firm-cloudflare-react"

git init
git add .
git commit -m "Deploy Sunkyung tax firm React site"
git branch -M main
git remote add origin https://github.com/본인아이디/sunkyung-tax-firm.git
git push -u origin main
```

이미 저장소에 파일이 있으면 아래 방식으로 강제 업로드할 수 있습니다.

```powershell
cd "$env:USERPROFILE\Desktop\sunkyung-tax-firm-cloudflare-react"

git init
git remote remove origin 2>$null
git remote add origin https://github.com/본인아이디/sunkyung-tax-firm.git
git branch -M main
git add .
git commit -m "Replace with Sunkyung tax firm React site"
git push -u origin main --force
```

### 4단계. Cloudflare Pages에 연결

1. Cloudflare 접속
2. Workers & Pages 클릭
3. Create application 클릭
4. Pages 선택
5. Connect to Git 클릭
6. GitHub 저장소 선택
7. 설정값 입력

입력값:

```text
Framework preset: Vite
Build command: npm run build
Build output directory: dist
Root directory: 비워두기
```

그리고 Deploy 클릭합니다.

### 5단계. 임시 링크 확인

배포가 끝나면 Cloudflare가 아래 같은 주소를 줍니다.

`https://sunkyung-tax-firm.pages.dev`

이 링크가 열리면 고객에게 먼저 전달하면 됩니다.

### 6단계. 고객 도메인 연결

Pages 프로젝트 화면에서:

1. Custom domains 클릭
2. Set up a custom domain 클릭
3. 고객 도메인 입력
4. Cloudflare 안내대로 DNS 연결

보통 `www.도메인.com`은 CNAME으로 연결하고, 루트 도메인은 Cloudflare 네임서버 이전이 가장 안정적입니다.

## 응급 Direct Upload 방식

GitHub가 어렵거나 급하면, `dist_direct_upload` 폴더 안의 파일만 Cloudflare Pages Direct Upload에 올리면 됩니다.

단, 이 방식은 수정할 때마다 다시 직접 업로드해야 하므로 장기 운영은 GitHub 연결 방식을 추천합니다.
