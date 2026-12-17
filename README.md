# 바람상점

## 소개

바람상점은 교육용 쇼핑몰입니다. 상품 목록을 보고, 상품을 검색하고, 장바구니를 사용할 수 있습니다. 실제 결제 기능은 없으며 개인정보를 저장하지 않습니다.

## 파일 역할

| 파일 | 역할 |
|---|---|
| [README.md](./README.md) | 프로젝트 안내 |
| [.env.example](./.env.example) | 환경 변수 예시 |
| [.gitignore](./.gitignore) | Git에서 제외할 파일과 폴더를 지정 |
| [.github/copilot-instructions.md](./.github/copilot-instructions.md) | Copilot 작업 안내 |
| [.github/workflows/ci.yml](./.github/workflows/ci.yml) | GitHub Actions에서 테스트하고 GitHub Pages에 배포 |
| [app.js](./app.js) | 상품 목록, 검색, 장바구니 화면 동작 |
| [cart.js](./cart.js) | 장바구니 수량 검증과 합계 계산 |
| [index.html](./index.html) | 쇼핑몰 페이지 구조 |
| [package.json](./package.json) | 프로젝트 정보와 실행·테스트 명령 |
| [products.json](./products.json) | 상품 정보 |
| [search.js](./search.js) | 상품 검색 |
| [storage.js](./storage.js) | 브라우저 장바구니 저장과 복원 |
| [style.css](./style.css) | 페이지 모양과 배치 |
| [docs/비밀값_점검표.md](./docs/비밀값_점검표.md) | 비밀값 점검표 |
| [docs/장애보고서_v2.md](./docs/장애보고서_v2.md) | v2 수량 입력 장애 보고서 |
| [images/desk_scene.png](./images/desk_scene.png) | 상품 이미지 파일 |
| [images/mug.png](./images/mug.png) | 머그컵 이미지 파일 |
| [images/mug_photo.png](./images/mug_photo.png) | 머그컵 사진 파일 |
| [images/notebook.png](./images/notebook.png) | 노트 이미지 파일 |
| [images/pouch.png](./images/pouch.png) | 파우치 이미지 파일 |
| [images/pouch_photo.png](./images/pouch_photo.png) | 파우치 사진 파일 |
| [tests/cart.test.mjs](./tests/cart.test.mjs) | 장바구니 기능 테스트 |
| [tests/search.test.mjs](./tests/search.test.mjs) | 상품 검색 테스트 |
| [tests/storage.test.mjs](./tests/storage.test.mjs) | 장바구니 저장·복원 테스트 |

## 준비

- Windows
- VS Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청할 수 있습니다.

> 이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘

또는 VS Code 터미널에서 다음 명령을 실행하고, 터미널에 표시된 로컬 서버 주소를 브라우저에서 엽니다.

```powershell
npm start
```

`index.html`을 더블클릭해서 열지 마세요. 로컬 서버를 통해 실행해야 합니다.

## 테스트

프로젝트 루트에서 다음 명령을 실행합니다. 테스트는 20개입니다. PowerShell에서 `npm test` 실행이 막히면 `npm.cmd test`를 사용합니다.

```powershell
npm test
```

## 배포

배포 대상은 Azure Static Web Apps입니다. 현재 저장소의 [.github/workflows/ci.yml](./.github/workflows/ci.yml)은 GitHub Pages 배포를 설정하고 있으며, Azure Static Web Apps 배포 파일은 확인되지 않았습니다. 따라서 Azure 설정값은 확인이 필요합니다.

- 앱 위치: 확인 필요
- 출력 위치: 확인 필요
- `skip_app_build`: 확인 필요
- 배포 주소: 확인 필요

## 장애 사례

[docs/장애보고서_v2.md](./docs/장애보고서_v2.md)

## 한계

실제 결제, 회원 기능, 주문 접수 기능은 없습니다. 브라우저에 표시되는 합계는 보여 주기용입니다. 실제 서비스에서는 서버에서 합계를 다시 계산해야 합니다.
