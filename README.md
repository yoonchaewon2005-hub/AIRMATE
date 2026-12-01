# AIRMATE Promotion Website

AIRMATE의 Figma `web` 프레임을 기반으로 구현한 정적 프로모션 사이트입니다. HTML, CSS, JavaScript로 구성되어 별도의 설치나 빌드 없이 실행할 수 있습니다.

## GitHub Pages 배포

1. ZIP을 열고 `index.html`, `styles.css`, `site.js`, `README.md`, `assets/`를 AIRMATE 저장소의 배포 브랜치 루트에 업로드합니다. 표시되는 경우 `.nojekyll`도 함께 올립니다. ZIP 파일 자체를 저장소에 올리면 페이지로 열리지 않습니다.
2. 저장소의 **Settings → Pages → Build and deployment**를 엽니다. **Source → Deploy from a branch**를 선택하고, 업로드한 브랜치와 **/ (root)**를 선택한 뒤 **Save**를 누릅니다.
3. **Settings → Pages**에 배포 URL이 표시되면 접속해 확인합니다. 이후 같은 저장소와 배포 설정을 유지하고 해당 브랜치에 수정 사항을 커밋하면 기존 주소가 갱신됩니다.

[GitHub Pages 공식 배포 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 영상 추가 및 교체

- 첫 화면 영상은 `assets/video/hero.mp4`에 저장합니다. GitHub 웹에서 업로드할 때는 파일당 25 MiB 이하로 준비하세요.
- 영상은 H.264 비디오와 AAC 오디오가 포함된 MP4를 권장합니다. 마지막 프레임까지 AIRMATE 타이틀과 슬로건이 영상에 들어 있어야 합니다.
- 페이지는 소리가 켜진 상태로 한 번 재생을 요청합니다. 브라우저가 소리 있는 재생을 차단하면 음소거로 자동 재생하고, 화면의 소리 버튼을 눌러 소리를 켤 수 있습니다. 음소거 자동 재생도 차단되면 가운데 재생 버튼이 표시됩니다. 영상은 한 번 재생하고 종료된 영상 요소를 유지하므로 스크롤로 복귀해도 다시 시작하지 않습니다.
- `assets/images/hero-poster.webp`는 영상 추가 전과 재생 시작 전에 쓰이는 첫 화면 이미지입니다.

## 로컬에서 보기

프로젝트 파일이 있는 위치에서 아래 명령을 실행하고 브라우저에서 `http://localhost:8000`을 엽니다. 영상과 에셋을 실제 배포 환경과 동일하게 확인하려면 HTTP로 접속하세요.

```sh
python -m http.server 8000
```

## 콘텐츠 수정

- `index.html`에서 섹션마다 고유한 ID를 사용합니다. 각 섹션 안에서 제목, 본문, 이미지 경로를 바꿀 수 있습니다. 마지막의 **Book Your Flight**는 현재 예약 절차 소개 섹션으로 이동합니다. 실제 예약 URL이 생기면 링크의 `href`를 교체하세요.
- `styles.css` 상단에 컬러, 간격, 글자 크기, 모션 기본값이 있습니다. 섹션별 스타일은 각 섹션의 클래스에서 찾을 수 있습니다. 특정 요소의 크롭은 해당 섹션의 이미지 스타일에서 조정합니다.
- `assets/images/`는 Figma에서 추출한 이미지를 담습니다. 파일을 같은 이름의 WebP로 교체하거나 해당 HTML 경로를 변경하세요. `assets/fonts/`에는 Pretendard와 라이선스가 있습니다. Impact는 시스템에 설치된 경우 사용합니다.
- 등장 효과는 `data-motion` 값으로 선택합니다. CSS의 `--duration`, `--delay`, `--from-x`, `--from-y`로 모션을 조정할 수 있습니다. 실행 시점은 `site.js`의 `IntersectionObserver`에 설정되어 있습니다.
