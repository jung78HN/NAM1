# 남현정 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 사이트입니다. GitHub 공개 저장소 목록을 프로젝트 카드로 보여 줍니다.

프로젝트 수행 내용은 [NAM1-summary.md](NAM1-summary.md)에 정리했습니다. 전체 원본 파일을 한 문서에서 확인하려면 [NAM1-project.md](NAM1-project.md)를 참고하세요.

## 실행

VS Code에서 프로젝트 폴더를 열고 Live Server 확장(ritwickdey.LiveServer)을 설치합니다. index.html을 우클릭해 **Open with Live Server**를 선택합니다.

## 구성과 동작

- index.html은 시맨틱 태그로 헤더, 메뉴, 본문과 하단을 구분합니다.
- css/style.css는 모바일부터 스타일을 적용합니다. 768px과 1024px에서 레이아웃이 바뀝니다. 메뉴는 Flexbox, 프로젝트 카드는 Grid로 배치합니다.
- js/main.js는 querySelector로 화면 요소를 찾고 addEventListener로 이벤트를 연결합니다.
- images/profile.svg는 이니셜 프로필 이미지입니다.

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | 테마를 바꾸고 localStorage에 저장 | data-theme에 맞는 색상 적용 |
| 페이지 열기 또는 재시도 | fetch와 async/await로 GitHub API 요청 | 로딩, 카드 목록, 빈 목록 또는 오류 표시 |
| 문의 폼 입력 또는 제출 | 필수값과 이메일 형식 검사 | 입력란 옆 오류 또는 성공 메시지 표시 |

스크롤 60px에서 헤더 배경이 바뀌고, 300px에서 맨 위로 버튼이 나타납니다. 섹션 애니메이션의 Intersection Observer 임계값은 0.2입니다. 문의 폼은 입력 검증을 실습합니다.

GitHub API는 jung78HN의 공개 저장소를 요청합니다. 응답 데이터에서 구조분해 할당으로 필요한 필드를 꺼내고 map으로 카드 목록을 만듭니다. 인증 없는 요청이 제한되면 오류 안내와 재시도 버튼이 표시됩니다.

## 배포

GitHub Pages 설정에서 **Deploy from a branch**를 선택하고 기본 브랜치의 **/(root)**를 지정합니다. 배포 URL은 게시 후 확인합니다.
