# NAM1 프로젝트 전체 내용

이 문서는 NAM1 프로젝트의 텍스트 파일과 SVG 자산을 한 파일에 모은 문서입니다. 원본 파일 경로를 제목으로 표시했습니다.

## 프로젝트 파일 목록

- `README.md`
- `index.html`
- `css/style.css`
- `js/main.js`
- `images/profile.svg`
- `resume.md`
- `rule.md`
- `terms.md`

## README.md

````markdown
# 남현정 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 사이트입니다. GitHub 공개 저장소 목록을 프로젝트 카드로 보여 줍니다.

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


````

## index.html

````html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="웹 개발을 배우는 남현정의 포트폴리오">
  <title>남현정 | 포트폴리오</title>
  <link rel="stylesheet" href="css/style.css">
  <script src="js/main.js" defer></script>
</head>
<body>
  <a class="skip" href="#home">본문으로 이동</a>
  <header class="site-header">
    <nav class="wrap nav" aria-label="주 메뉴">
      <a class="brand" href="#home">현정<span>.</span></a>
      <div id="menu" class="menu">
        <a href="#about">소개</a><a href="#skills">기술</a><a href="#projects">프로젝트</a><a href="#resume">이력서</a><a href="#contact">문의</a>
      </div>
      <button id="theme" class="icon" type="button" aria-label="다크 모드" aria-pressed="false"><span aria-hidden="true">☾</span></button>
      <button id="menu-toggle" class="icon" type="button" aria-controls="menu" aria-expanded="false" aria-label="메뉴 열기"><span aria-hidden="true">☰</span></button>
    </nav>
  </header>
  <main>
    <section id="home" class="hero">
      <div class="wrap hero-inner">
        <div>
          <p class="eyebrow">남현정의 포트폴리오</p>
          <h1>안녕하세요,<br>남현정입니다<span>.</span></h1>
          <p class="intro">HTML, CSS, JavaScript를 배우며<br>브라우저에서 작동하는 웹사이트를 만들고 있어요.</p>
          <a class="button" href="#projects">프로젝트 보기 <span aria-hidden="true">↗</span></a>
        </div>
        <div class="hero-art" aria-hidden="true"><span>&lt;</span><span>/</span><span>&gt;</span></div>
      </div>
    </section>
    <section id="about" class="wrap section reveal">
      <p class="eyebrow">About</p>
      <h2>저를 소개합니다</h2>
      <div class="about">
        <img src="images/profile.svg" width="160" height="160" alt="현정의 이니셜 HJ가 들어간 프로필 일러스트">
        <div><p>개발 환경을 세팅하는 실습에서 시작해, 이제는 직접 만든 화면에 동작을 더하는 과정을 배우고 있습니다.</p>
        <p>이 포트폴리오에는 기기 화면에 맞춰 바뀌는 레이아웃과 GitHub에서 가져온 프로젝트 목록을 담았습니다.</p></div>
      </div>
    </section>
    <section id="skills" class="wrap section reveal">
      <p class="eyebrow">Skills</p><h2>사용한 기술</h2>
      <ul class="skills">
        <li><strong>HTML</strong><span>시맨틱 구조와 접근 가능한 폼</span></li>
        <li><strong>CSS</strong><span>Flexbox, Grid, 반응형 디자인</span></li>
        <li><strong>JavaScript</strong><span>이벤트 처리, DOM 업데이트, Fetch</span></li>
        <li><strong>Git &amp; GitHub</strong><span>버전 관리와 프로젝트 공유</span></li>
      </ul>
    </section>
    <section id="projects" class="wrap section reveal">
      <p class="eyebrow">Projects</p><h2>GitHub 프로젝트</h2>
      <p id="project-status" role="status"></p>
      <button id="retry" class="button secondary" type="button" hidden>다시 시도</button>
      <div id="project-list" class="projects" aria-busy="false"></div>
      <noscript>프로젝트 목록을 보려면 JavaScript를 활성화해 주세요.</noscript>
    </section>
    <section id="resume" class="wrap section reveal">
      <p class="eyebrow">Resume</p>
      <div class="section-heading">
        <div>
          <h2>경험과 자격</h2>
          <p>개인정보를 제외하고 학력, 활동, 자격증을 정리했습니다.</p>
        </div>
        <a class="button secondary" href="resume.md" download>Markdown 다운로드</a>
      </div>
      <div class="resume-grid">
        <article class="resume-block">
          <h3>지원 정보</h3>
          <dl class="resume-list">
            <div><dt>직업</dt><dd>취업준비생</dd></div>
            <div><dt>희망 직무</dt><dd>사회복지사</dd></div>
          </dl>
        </article>
        <article class="resume-block">
          <h3>학력</h3>
          <dl class="resume-list">
            <div><dt>2001</dt><dd>창원문성대학교 관광통역과 졸업</dd></div>
          </dl>
        </article>
        <article class="resume-block resume-wide">
          <h3>경력 및 활동</h3>
          <ul class="resume-items">
            <li><strong>2000.06–2001.08</strong><span>주식회사 대동주택 · 총무부 비서직</span></li>
            <li><strong>2005.06–2006.11</strong><span>경남대한건축사협회 · 관리부</span></li>
            <li><strong>2017.03–2018.12</strong><span>초등학교 ‘책 읽어주는 엄마’ 봉사활동</span></li>
            <li><strong>2020.03–2026.01.22</strong><span>1365포털 국내 봉사활동 · 총 489시간 40분</span></li>
          </ul>
        </article>
        <article class="resume-block resume-wide">
          <h3>자격증</h3>
          <ul class="resume-items credentials">
            <li><strong>2025.05.19</strong><span>사회복지사 자격증 · 보건복지부</span></li>
            <li><strong>2023.12.21</strong><span>요양보호사 자격증 · 경남도지사</span></li>
            <li><strong>2023.08.27</strong><span>ITQ 한글 컴퓨터 자격증 · 공인자격증</span></li>
            <li><strong>2008.06.22</strong><span>한국네일협회 1급 자격증</span></li>
            <li><strong>2003.10.10</strong><span>자동차운전면허 2종 보통</span></li>
            <li><strong>2001.08.30</strong><span>국내여행 안내원 자격증</span></li>
          </ul>
        </article>
      </div>
    </section>
    <section id="contact" class="wrap section reveal">
      <p class="eyebrow">Contact</p><h2>문의하기</h2>
      <p>문의 양식의 입력을 확인하는 실습입니다. 메시지는 저장되거나 전송되지 않습니다.</p>
      <form id="contact-form" novalidate>
        <label for="name">이름</label>
        <input id="name" name="name" autocomplete="name" required aria-describedby="name-error">
        <p id="name-error" class="error"></p>
        <label for="email">이메일</label>
        <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error">
        <p id="email-error" class="error"></p>
        <label for="message">메시지</label>
        <textarea id="message" name="message" rows="5" required aria-describedby="message-error"></textarea>
        <p id="message-error" class="error"></p>
        <button class="button" type="submit">입력 확인</button>
        <p id="form-status" role="status"></p>
      </form>
    </section>
  </main>
  <footer class="site-footer"><div class="wrap footer-inner">
    <small>© 남현정</small><a href="https://github.com/jung78HN">GitHub ↗</a>
  </div></footer>
  <button id="to-top" class="icon to-top" type="button" aria-label="맨 위로 이동" hidden>↑</button>
</body>
</html>


````

## css/style.css

````css
:root {
  color-scheme: light;
  --bg: #f8f6ef;
  --surface: #fffdf8;
  --hero: #eeebfc;
  --ink: #221b3d;
  --muted: #594f68;
  --accent: #5438ae;
  --on-accent: #fff;
  --line: #d7cee2;
  --danger: #a3293d;
  --shadow: 0 12px 26px #24184512;
  --font: system-ui, "Malgun Gothic", sans-serif;
  --gap: 1rem;
  --header-height: 4.25rem;
}
[data-theme="dark"] {
  color-scheme: dark;
  --bg: #191525;
  --surface: #211b33;
  --hero: #28203f;
  --ink: #faf4ff;
  --muted: #c5bad6;
  --accent: #c5b4ff;
  --on-accent: #271746;
  --line: #514565;
  --danger: #ffa4af;
  --shadow: 0 12px 26px #0004;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-height) + 1rem); }
body { margin: 0; color: var(--ink); background: var(--bg); font: 1rem/1.65 var(--font); }
[hidden] { display: none !important; }
a { color: var(--accent); }
button { cursor: pointer; }
button, input, textarea { font: inherit; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
.skip { position: fixed; z-index: 5; left: 1rem; top: 1rem; padding: .5rem; background: var(--surface); transform: translateY(-200%); }
.skip:focus { transform: none; }
.wrap { width: min(100% - 2rem, 70rem); margin-inline: auto; }
.site-header { position: sticky; top: 0; z-index: 2; background: var(--bg); transition: background .2s, box-shadow .2s; }
.site-header.scrolled { background: var(--surface); box-shadow: var(--shadow); }
.nav { display: flex; align-items: center; gap: .65rem; min-height: var(--header-height); }
.brand { margin-right: auto; color: var(--ink); font-size: 1.45rem; font-weight: 850; text-decoration: none; }
.brand span, h1 span { color: var(--accent); }
.menu { display: none; }
.menu.active { display: grid; position: absolute; inset: 100% 1rem auto; padding: .65rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); box-shadow: var(--shadow); }
.menu a { padding: .55rem .7rem; color: var(--ink); text-decoration: none; border-radius: .5rem; }
.menu a:hover { background: var(--hero); }
.icon, .button { border-radius: .7rem; transition: transform .2s, background .2s, box-shadow .2s; }
.icon { min-width: 2.75rem; min-height: 2.75rem; border: 1px solid var(--line); background: var(--surface); color: var(--ink); }
.button { display: inline-block; padding: .72rem 1.1rem; border: 1px solid transparent; background: var(--accent); color: var(--on-accent); text-decoration: none; font-weight: 750; }
.secondary { background: var(--surface); border-color: var(--line); color: var(--accent); }
.icon:hover, .button:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.hero { background: var(--hero); }
.hero-inner { display: grid; align-items: center; gap: 2rem; padding-block: clamp(3.5rem, 9vw, 8rem); }
.eyebrow { margin: 0 0 .65rem; color: var(--accent); font-size: .83rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
h1, h2, h3 { margin: 0; line-height: 1.17; overflow-wrap: anywhere; }
h1 { font-size: clamp(2.8rem, 8vw, 5.5rem); letter-spacing: -.07em; }
h2 { font-size: clamp(1.85rem, 4vw, 3rem); letter-spacing: -.045em; }
p { color: var(--muted); }
.intro { margin: 1.2rem 0 1.65rem; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
.section-heading p { margin-bottom: 0; }
.resume-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: var(--gap); }
.resume-block { padding: 1.25rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--surface); box-shadow: var(--shadow); }
.resume-block h3 { margin-bottom: 1rem; font-size: 1.15rem; }
.resume-wide { grid-column: 1 / -1; }
.resume-list { margin: 0; }
.resume-list div { display: grid; grid-template-columns: 6rem 1fr; gap: .75rem; padding: .65rem 0; border-top: 1px solid var(--line); }
.resume-list div:first-child { border-top: 0; padding-top: 0; }
.resume-list dt { color: var(--muted); font-weight: 700; }
.resume-list dd { margin: 0; }
.resume-items { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr)); gap: .7rem 1rem; margin: 0; padding: 0; list-style: none; }
.resume-items li { display: grid; gap: .15rem; padding: .7rem 0; border-top: 1px solid var(--line); }
.resume-items li strong { color: var(--accent); font-size: .9rem; }
.resume-items li span { color: var(--muted); }
.hero-art { display: flex; align-items: center; justify-content: center; min-height: 10rem; border: 1px solid var(--line); border-radius: 2rem; background: var(--surface); color: var(--accent); font: 700 clamp(3.5rem, 12vw, 9rem)/1 monospace; box-shadow: var(--shadow); }
.hero-art span:nth-child(2) { color: var(--muted); }
.section { padding-block: clamp(2.75rem, 6vw, 5rem); border-bottom: 1px solid var(--line); }
.about { display: flex; flex-wrap: wrap; align-items: center; gap: 1.3rem; margin-top: 1.4rem; }
.about div { flex: 1 1 17rem; }
.about img { border-radius: 1.25rem; }
.skills, .projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: var(--gap); }
.skills { margin: 1.5rem 0 0; padding: 0; list-style: none; }
.skills li, .card { padding: 1.2rem; background: var(--surface); border: 1px solid var(--line); border-radius: 1rem; box-shadow: var(--shadow); }
.skills span { display: block; color: var(--muted); }
.card { transition: transform .2s, box-shadow .2s; overflow-wrap: anywhere; }
.card:hover { transform: translateY(-4px); box-shadow: 0 14px 32px #24184526; }
.card a { font-weight: 700; }
form { display: grid; max-width: 36rem; gap: .4rem; margin-top: 1.1rem; }
form label { font-weight: 700; }
form input, form textarea { width: 100%; padding: .7rem .8rem; border: 1px solid var(--line); border-radius: .65rem; background: var(--surface); color: var(--ink); }
form textarea { resize: vertical; }
form button { justify-self: start; }
.error { margin: 0 0 .55rem; color: var(--danger); font-size: .9rem; }
[aria-invalid="true"] { border-color: var(--danger); }
#form-status { margin: 0; }
.footer-inner { display: flex; justify-content: space-between; gap: 1rem; padding-block: 1.5rem; }
.to-top { position: fixed; right: 1rem; bottom: 1rem; z-index: 1; box-shadow: var(--shadow); }
@keyframes reveal { from { opacity: .25; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
.reveal.visible { animation: reveal .5s ease-out both; }
@media (min-width: 768px) {
  .wrap { width: min(100% - 5rem, 70rem); }
  .hero-inner { grid-template-columns: 1.2fr 1fr; }
  .hero-art { aspect-ratio: 4 / 3; }
  .menu, .menu.active { display: flex; position: static; padding: 0; border: 0; background: transparent; box-shadow: none; }
  #menu-toggle { display: none; }
}
@media (max-width: 767px) {
  .section-heading { align-items: start; flex-direction: column; }
}
@media (min-width: 1024px) {
  .hero-inner { gap: 4rem; }
  .skills { grid-template-columns: repeat(4, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}


````

## js/main.js

````javascript
const select = (selector) => document.querySelector(selector);
const header = select('.site-header');
const menu = select('#menu');
const menuToggle = select('#menu-toggle');
const themeToggle = select('#theme');
const toTop = select('#to-top');
const desktop = matchMedia('(min-width: 768px)');

const reflectMenu = (open) => {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  menu.classList.remove('active');
  reflectMenu(false);
};

menuToggle.addEventListener('click', () => {
  reflectMenu(menu.classList.toggle('active'));
});

document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
    menuToggle.focus();
  }
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
desktop.addEventListener('change', closeMenu);

let theme = 'light';
try {
  theme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
} catch {
  // Storage may be disabled by the browser.
}
const renderTheme = () => {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.querySelector('span').textContent = theme === 'dark' ? '☀' : '☾';
};
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // The current page can still switch themes.
  }
});
renderTheme();

const renderScroll = () => {
  header.classList.toggle('scrolled', scrollY >= 60);
  toTop.hidden = scrollY < 300;
};
window.addEventListener('scroll', renderScroll, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
renderScroll();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('visible');
      observer.unobserve(target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

const username = 'jung78HN';
const projects = select('#project-list');
const projectStatus = select('#project-status');
const retry = select('#retry');
let projectState = { status: 'loading', repositories: [], rateLimited: false };

const projectCard = ({ name, description, language, html_url }) => {
  const card = document.createElement('article');
  card.className = 'card';
  // Use a template for static markup and textContent for untrusted API values.
  card.innerHTML = `
    <h3></h3>
    <p class="description"></p>
    <p class="language"></p>
    <a>저장소 보기 ↗</a>
  `;
  card.querySelector('h3').textContent = name;
  card.querySelector('.description').textContent = description || '저장소 설명이 없습니다.';
  card.querySelector('.language').textContent = language || '언어 정보 없음';
  const url = new URL(html_url);
  const link = card.querySelector('a');
  if (url.origin === 'https://github.com') {
    link.href = url.href;
    link.setAttribute('aria-label', `${name} 저장소 보기`);
  } else {
    link.remove();
  }
  return card;
};

const renderProjects = () => {
  const { status, repositories, rateLimited } = projectState;
  const messages = {
    loading: '프로젝트를 불러오는 중…',
    success: `공개 저장소 ${repositories.length}개`,
    empty: '표시할 프로젝트가 없습니다.',
    error: rateLimited
      ? '프로젝트를 불러올 수 없습니다. GitHub 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.'
      : '프로젝트를 불러올 수 없습니다.'
  };
  const cards = repositories.map(projectCard);
  projects.replaceChildren(...cards);
  projects.setAttribute('aria-busy', String(status === 'loading'));
  projectStatus.textContent = messages[status];
  retry.hidden = status !== 'error';
};

const loadProjects = async () => {
  projectState = { status: 'loading', repositories: [], rateLimited: false };
  renderProjects();
  let rateLimited = false;
  try {
    const repositories = [];
    const endpoint = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;
    for (let page = 1; ; page += 1) {
      const response = await fetch(`${endpoint}?sort=updated&per_page=100&page=${page}`, {
        signal: AbortSignal.timeout(10000)
      });
      if (!response.ok) {
        rateLimited = response.status === 403 || response.status === 429;
        throw new Error(`GitHub API: ${response.status}`);
      }
      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('Unexpected GitHub response');
      repositories.push(...batch);
      if (batch.length < 100) break;
    }
    projectState = { status: repositories.length ? 'success' : 'empty', repositories, rateLimited: false };
    renderProjects();
  } catch {
    projectState = { status: 'error', repositories: [], rateLimited };
    renderProjects();
  }
};
retry.addEventListener('click', loadProjects);
loadProjects();

const form = select('#contact-form');
const formStatus = select('#form-status');
const fields = [...form.querySelectorAll('input, textarea')];
const fieldErrors = new Map();
const requiredErrors = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.'
};

const validateField = (field) => {
  let error = '';
  if (!field.value.trim()) error = requiredErrors[field.name];
  else if (field.type === 'email' && field.validity.typeMismatch) error = '올바른 이메일 형식으로 입력해 주세요.';
  fieldErrors.set(field, error);
  document.getElementById(`${field.id}-error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    validateField(field);
    formStatus.textContent = '';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  fields.forEach(validateField);
  const firstInvalid = fields.find((field) => fieldErrors.get(field));
  if (firstInvalid) {
    formStatus.textContent = '';
    firstInvalid.focus();
    return;
  }
  form.reset();
  formStatus.textContent = '입력 확인이 완료되었습니다.';
});

````

## images/profile.svg

````svg
<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
  <rect width="160" height="160" rx="20" fill="#e0d8f8"/>
  <circle cx="80" cy="74" r="47" fill="#5438ae"/>
  <path d="M0 145Q79 116 160 145v15H0z" fill="#b7a2f1"/>
  <text x="80" y="86" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="750" font-size="37" fill="#fff">HJ</text>
</svg>


````

## resume.md

````markdown
# 이력서

> 개인정보 보호를 위해 이름, 사진, 생년월일, 주소, 전화번호, 이메일은 제외한 정리본입니다.

## 지원 정보

| 항목 | 내용 |
| --- | --- |
| 직업 | 취업준비생 |
| 희망 직무 | 사회복지사 |

## 학력

| 졸업 연도 | 학교 및 전공 | 비고 |
| --- | --- | --- |
| 2001 | 창원문성대학교 관광통역과 졸업 |  |

## 경력 및 활동

| 기간 | 기관 및 활동 | 내용 |
| --- | --- | --- |
| 2000.06–2001.08 | 주식회사 대동주택 | 총무부 비서직 |
| 2005.06–2006.11 | 경남대한건축사협회 | 관리부 |
| 2017.03–2018.12 | 초등학교 봉사활동 | ‘책 읽어주는 엄마’ 활동 |
| 2020.03–2026.01.22 | 1365포털 국내 봉사활동 | 총 489시간 40분 (2026.03.10 기준) |

## 자격증

| 취득일 | 자격증 | 발급·관련 기관 |
| --- | --- | --- |
| 2001.08.30 | 국내여행 안내원 자격증 | 학과 자격증 |
| 2003.10.10 | 자동차운전면허 2종 보통 |  |
| 2008.06.22 | 한국네일협회 1급 자격증 | 한국네일협회 |
| 2023.08.27 | ITQ 한글 컴퓨터 자격증 | 공인자격증 |
| 2023.12.21 | 요양보호사 자격증 | 경남도지사 |
| 2025.05.19 | 사회복지사 자격증 | 보건복지부 |

## 추가 기재된 자격 및 증명

- 사회복지사 2급 자격증
- ITQ 한글 자격증
- 요양사 자격증
- 관광여행사 가이드 자격증

## 기타

- 인터넷 사용 가능

## 자기 확인

원본 이력서에는 기재 내용이 사실과 틀림없다는 확인 문구와 작성일·서명이 포함되어 있습니다. 개인정보 제외본에서는 해당 서명 정보도 생략했습니다.


````

## rule.md

````markdown
# 나를 소개하는 웹페이지 처음부터 만들기

## 1. 미션의 목적과 최종 결과물

순수 HTML, CSS, JavaScript로 반응형 자기소개 포트폴리오 웹사이트 1개를 만들고 GitHub Pages로 배포한다. 모바일, 태블릿, 데스크톱에서 레이아웃과 기능이 동작해야 한다.

이 미션의 핵심은 **이벤트 → 상태 변경 → DOM 업데이트** 흐름을 이해하는 것이다. DOM 조작, 이벤트 처리, 비동기 API 요청을 익혀 React의 상태와 렌더링을 배우기 위한 기초를 다진다. 시각적 완성도보다 각 기능이 어떤 상태를 바꾸고 그 결과를 화면에 어떻게 표시하는지 설명할 수 있어야 한다.

## 2. 개발 환경과 코드 규칙

- VS Code와 Live Server로 로컬 개발 환경을 구성한다.
- `index.html`은 메인 페이지, `css/`는 스타일시트, `js/`는 JavaScript, `images/`는 이미지 파일에 사용한다.
- `index.html`에 외부 스타일시트 `css/style.css`와 외부 JavaScript 파일을 연결한다. 스크립트에 `defer`를 설정한다.
- 순수 HTML, CSS, JavaScript를 사용한다. React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 프레임워크와 라이브러리는 사용하지 않는다. Font Awesome 같은 아이콘과 Google Fonts 같은 웹 폰트는 허용한다.
- 변수는 `const`와 `let`으로 선언한다. 이벤트는 `addEventListener()`로 연결한다. `var`, HTML의 `onclick` 속성, 인라인 스타일 `style="..."` 사용은 금지한다.
- 최신 Chrome에서 정상 동작해야 한다.

## 3. 필수 구현 사항

### 3.1 HTML 구조

- [ ] 역할에 맞는 시맨틱 태그 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`를 사용한다.
- [ ] 내비게이션에 각 섹션으로 이동하는 앵커 링크를 넣고 링크의 `href`와 대상의 `id`를 연결한다.
- [ ] 모든 이미지에 의미 있는 `alt`를 작성한다.
- [ ] 문의 폼의 각 입력란에 `<label>`을 붙이고 `for`와 입력란의 `id`를 일치시킨다.

| 영역 | 필수 내용 |
| --- | --- |
| Hero | 인사말, 프로젝트 보기 등 다음 행동으로 이어지는 CTA 버튼 |
| About | 자기소개, 프로필 이미지 |
| Skills | 기술 스택 목록 |
| Projects | 본인의 GitHub 저장소를 보여 주는 카드 |
| Contact | 이름, 이메일, 메시지 입력란이 있는 문의 폼 |
| Footer | 저작권 표시, 소셜 링크 |

### 3.2 CSS와 반응형 레이아웃

- [ ] `:root`에 색상, 폰트, 간격을 CSS 변수로 정의한다. `[data-theme="dark"]`에 다크 모드용 변수 값을 정의한다.
- [ ] 내비게이션에 Flexbox를 적용해 로고를 왼쪽, 메뉴를 오른쪽에 배치한다.
- [ ] Projects 카드에는 CSS Grid를 사용하고 `auto-fit`과 `minmax()`로 화면 너비에 따라 열 수가 바뀌도록 한다.
- [ ] 모바일 화면을 기본으로 작성하고, `768px` 이상에서 태블릿, `1024px` 이상에서 데스크톱 레이아웃을 적용한다.
- [ ] 모바일에서는 내비게이션 메뉴를 기본으로 숨기고 햄버거 버튼을 표시한다.
- [ ] 버튼과 카드에 `:hover`와 `transition`을 적용하고, 카드에는 `box-shadow`를 적용한다.

### 3.3 JavaScript 문법과 DOM 조작

- [ ] `querySelector()`와 `querySelectorAll()`로 요소를 선택한다.
- [ ] `textContent`와 `innerHTML`로 내용을 갱신하고, `classList.add()`, `remove()`, `toggle()`로 클래스를 조작한다.
- [ ] `click`, `submit`, `scroll`, `input` 이벤트를 처리한다. 문의 폼의 기본 제출은 `event.preventDefault()`로 막는다.
- [ ] 화살표 함수와 구조분해 할당을 활용한다. `map()`과 템플릿 리터럴로 저장소 데이터를 HTML 카드로 변환하고, `forEach()`로 배열을 순회한다.

### 3.4 인터랙션과 폼

| 기능 | 확인할 동작 |
| --- | --- |
| 햄버거 메뉴 | 모바일에서 버튼을 누를 때마다 `classList.toggle('active')`로 메뉴를 열고 닫는다. |
| 부드러운 스크롤 | 메뉴 링크를 클릭하면 해당 섹션으로 부드럽게 이동한다. |
| 맨 위로 가기 버튼 | 스크롤 위치가 `300px` 이상이면 표시한다. 버튼을 누르면 페이지 맨 위로 이동한다. |
| 내비게이션 배경색 | 스크롤 위치가 `60px` 이상이면 내비게이션 배경색을 바꾼다. |
| 다크 모드 | 버튼으로 테마를 전환하고 `localStorage`에 저장한다. 새로고침하면 저장한 테마를 적용한다. |
| 스크롤 애니메이션 | `IntersectionObserver`로 요소가 화면에 들어올 때 애니메이션을 적용한다. 임계값은 `0.2` 이상을 권장한다. |
| 문의 폼 | 이름, 이메일, 메시지의 필수 입력과 이메일 형식을 검사한다. 오류는 해당 입력란 가까이에 표시한다. 기본 제출을 막고, 검사를 통과한 경우 성공 메시지를 표시한다. |

스크롤 버튼과 내비게이션의 기준값 또는 애니메이션 임계값을 변경했다면 실제 값을 `README.md`에 기록한다.

### 3.5 GitHub API 연동

- [ ] `fetch()`와 `async`/`await`로 본인의 GitHub 저장소를 요청한다.
- [ ] 엔드포인트는 `https://api.github.com/users/{본인아이디}/repos`를 사용한다.
- [ ] `try`/`catch`로 오류를 처리한다. HTTP `403` 등 실패 응답도 오류 화면으로 이어지게 한다.
- [ ] 미션에서 안내한 비인증 요청 한도는 시간당 60회다. 짧은 시간에 반복 새로고침을 피한다.

| 요청 상태 | Projects 영역에 표시할 내용 |
| --- | --- |
| 로딩 | 스피너 또는 ‘로딩 중…’ |
| 성공 | 저장소 카드 목록 |
| 실패 | ‘프로젝트를 불러올 수 없습니다’ 메시지와 ‘다시 시도’ 버튼 |
| 빈 목록 | ‘표시할 프로젝트가 없습니다’ 메시지 |

### 3.6 상태와 화면 업데이트

상태가 바뀌면 화면이 그에 맞게 달라지는 흐름을 **최소 3가지** 구현한다.

| 시작 동작 | 바뀌는 상태 | 화면 변화 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | 밝은 테마 또는 어두운 테마 | 전체 화면의 색상 변경 |
| GitHub API 요청 | 로딩, 성공, 실패 또는 빈 목록 | Projects 영역의 메시지나 카드 변경 |
| 문의 폼 입력 | 입력값이 유효한지 여부 | 입력란 주변의 오류 메시지 표시 또는 숨김 |
| 언어 필터 버튼 클릭 (선택) | 선택한 언어 | 선택 조건에 맞는 프로젝트만 표시 |

## 4. 배포 및 제출 점검

- [ ] GitHub Pages로 배포하고 외부에서 접속할 수 있는 URL을 확보한다.
- [ ] 배포 URL을 최신 Chrome에서 열어 모바일, 태블릿, 데스크톱 레이아웃을 확인한다.
- [ ] 햄버거 메뉴, 다크 모드와 새로고침 후 테마 유지, 부드러운 스크롤, 맨 위로 가기, 내비게이션 배경색, 스크롤 애니메이션을 확인한다.
- [ ] GitHub API의 로딩, 성공, 실패, 빈 목록 화면과 재시도 동작을 확인한다.
- [ ] 문의 폼에 빈 값, 잘못된 이메일, 올바른 입력을 각각 넣어 오류와 성공 메시지를 확인한다.
- [ ] `README.md`에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷을 포함한다.
- [ ] GitHub 저장소 URL, GitHub Pages URL, 데스크톱·모바일·다크 모드 화면 스크린샷을 제출한다.

## 5. 발표 준비

자신이 만든 화면과 코드에서 사례를 하나씩 보여 주며 설명한다.

1. 시맨틱 태그를 쓰는 이유와 어떤 기준으로 HTML 구조를 나누었는가?
2. Flexbox와 Grid는 어떻게 다르며, 각각 어느 부분에 왜 사용했는가?
3. `querySelector()`로 요소를 찾은 다음 `addEventListener()`로 이벤트를 연결하면 어떤 일이 일어나는가?
4. 화살표 함수, 구조분해 할당, `map()`, `filter()`는 각각 어떤 일을 하며 언제 사용하는가?
5. `fetch()`와 `async`/`await`로 GitHub 데이터를 어떻게 가져왔으며, 로딩·성공·실패·빈 목록을 화면에 어떻게 표현했는가?
6. 다크 모드 같은 기능 하나에서 이벤트, 상태 변경, DOM 업데이트가 어떤 순서로 일어나는가?

## 6. 보너스 과제 (선택)

- `filter()`로 GitHub 프로젝트를 프로그래밍 언어별로 표시한다.
- Hero에 글자가 한 글자씩 나타나는 타이핑 효과를 적용한다.
- Formspree 또는 EmailJS를 연동해 문의를 실제로 전송한다.
- `prefers-color-scheme` 미디어 쿼리로 시스템 테마 설정을 감지한다.

## 7. 화면 구성 참고 예시

데스크톱 화면의 배치 예시다. 색상과 구체적인 디자인은 자유롭게 정한다.

| 영역 | 화면에 보이는 예시 |
| --- | --- |
| Header | 왼쪽에 로고, 오른쪽에 메뉴와 다크 모드 버튼 |
| Hero | 인사말과 이름, ‘프로젝트 보기’와 ‘문의하기’ 버튼 |
| About | 프로필 사진과 자기소개 |
| Skills | 기술 스택 목록 |
| Projects | 가로로 나란한 저장소 카드. 저장소 이름과 별 개수 표시 |
| Contact | 이름, 이메일, 메시지 입력란과 제출 버튼 |
| Footer | 저작권 문구, GitHub 및 LinkedIn 등 소셜 링크 |


````

## terms.md

````markdown
# 웹페이지 미션 용어 정리

미션에 등장하는 용어를 처음 배우는 사람이 이해하기 쉽게 정리한 문서입니다.

## 1. 웹 기본 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| 웹사이트 | 인터넷 브라우저에서 보는 여러 페이지와 기능의 묶음입니다. |
| 포트폴리오 | 내가 만든 작업물과 능력을 보여 주는 웹사이트입니다. |
| 브라우저 | HTML, CSS, JavaScript를 읽어 웹페이지로 보여 주는 프로그램입니다. Chrome, Edge가 대표적입니다. |
| 프레임워크 | 웹사이트를 정해진 방식으로 빠르게 만들도록 도와주는 도구 모음입니다. React, Vue, Angular가 예입니다. |
| 라이브러리 | 특정 기능을 쉽게 사용하도록 미리 만들어 둔 코드입니다. |
| 반응형 웹 | 화면 크기에 따라 메뉴, 글자, 카드 배치가 알맞게 바뀌는 웹페이지입니다. |
| UI | 사용자가 보고 누르고 입력하는 화면 부분입니다. |
| UX | 사용자가 웹사이트를 이용하면서 느끼는 편리함과 사용 경험입니다. |
| 이벤트 | 클릭, 입력, 제출, 스크롤처럼 사용자가 하거나 브라우저에서 발생하는 일입니다. |
| 상태 | 현재 프로그램이 기억하고 있는 정보입니다. 예를 들어 현재 테마가 밝은 모드인지 어두운 모드인지가 상태입니다. |
| 렌더링 | 데이터나 상태를 화면에 보이게 만드는 과정입니다. |

## 2. HTML 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| HTML | 웹페이지의 구조와 내용을 작성하는 언어입니다. 집의 뼈대와 같습니다. |
| 태그 | HTML에서 내용을 역할별로 표시하는 기호입니다. `<p>`는 문단, `<img>`는 이미지를 뜻합니다. |
| 요소 | 시작 태그, 내용, 끝 태그를 합친 하나의 HTML 단위입니다. |
| 속성 | 태그에 추가 정보를 적는 부분입니다. `src`, `href`, `alt`, `id`가 예입니다. |
| 시맨틱 태그 | 태그 이름만 보고도 내용의 역할을 알 수 있는 태그입니다. |
| 시맨틱 마크업 | 내용의 역할에 맞는 태그를 골라 HTML 구조를 작성하는 방법입니다. |
| `<header>` | 페이지나 영역의 위쪽 부분입니다. 로고나 소개 내용을 넣습니다. |
| `<nav>` | 다른 페이지나 섹션으로 이동하는 메뉴입니다. |
| `<main>` | 페이지에서 가장 중요한 본문입니다. 한 페이지에 보통 하나를 둡니다. |
| `<section>` | 주제가 같은 내용을 묶는 영역입니다. About, Skills, Projects에 사용할 수 있습니다. |
| `<article>` | 다른 곳에서도 독립적으로 사용할 수 있는 하나의 글이나 카드입니다. 프로젝트 카드가 예입니다. |
| `<footer>` | 페이지의 아래쪽 부분입니다. 저작권과 소셜 링크를 넣습니다. |
| 앵커 링크 | 같은 페이지의 특정 위치나 다른 페이지로 이동하는 링크입니다. `href="#about"`처럼 작성합니다. |
| `id` | HTML 요소에 붙이는 고유한 이름입니다. 앵커 링크의 이동 대상이 됩니다. |
| `class` | 여러 요소를 묶어 CSS나 JavaScript에서 찾을 때 사용하는 이름입니다. |
| `alt` | 이미지가 보이지 않을 때 이미지 내용을 설명하는 글입니다. 접근성을 위해 작성합니다. |
| `<label>` | 입력란이 무엇을 입력하는 곳인지 알려 주는 설명입니다. `for`와 입력란의 `id`를 연결합니다. |
| 폼 | 이름, 이메일, 메시지처럼 사용자의 정보를 입력받는 영역입니다. |
| CTA | 사용자가 다음 행동을 하도록 안내하는 버튼이나 링크입니다. ‘프로젝트 보기’가 예입니다. |
| 접근성 | 장애가 있거나 다양한 환경의 사용자도 웹사이트를 사용할 수 있게 만드는 성질입니다. |

## 3. CSS 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| CSS | HTML의 색상, 크기, 간격, 배치를 꾸미는 언어입니다. 집의 인테리어와 같습니다. |
| 선택자 | 스타일을 적용할 HTML 요소를 고르는 문법입니다. `.card`, `#menu`가 예입니다. |
| CSS 변수 | 색상이나 간격처럼 반복해서 사용하는 값을 이름으로 저장한 것입니다. `:root`에 정의할 수 있습니다. |
| `:root` | 문서 전체에서 사용할 CSS 변수를 선언하는 선택자입니다. |
| Flexbox | 한 줄이나 한 열처럼 한 방향으로 요소를 정렬하는 CSS 배치 방식입니다. 내비게이션에 적합합니다. |
| Grid | 행과 열을 함께 사용해 요소를 칸으로 배치하는 CSS 방식입니다. 프로젝트 카드에 적합합니다. |
| 모바일 퍼스트 | 작은 화면용 스타일을 먼저 작성하고 큰 화면에 필요한 스타일을 추가하는 방법입니다. |
| 브레이크포인트 | 화면 크기에 따라 CSS 규칙을 바꾸는 기준 너비입니다. 미션에서는 768px과 1024px을 사용합니다. |
| 미디어 쿼리 | 화면 너비나 사용자 설정에 따라 다른 CSS를 적용하는 문법입니다. `@media`로 작성합니다. |
| `auto-fit` | Grid에서 화면에 들어갈 수 있는 만큼 열을 자동으로 배치합니다. |
| `minmax()` | Grid 열의 최소 크기와 최대 크기를 정합니다. |
| 다크 모드 | 어두운 배경과 밝은 글자를 사용하는 화면 테마입니다. |
| `transition` | 색상이나 크기 변화가 갑자기 바뀌지 않고 부드럽게 바뀌게 합니다. |
| `hover` | 마우스를 요소 위에 올렸을 때 적용되는 상태입니다. |
| `box-shadow` | 카드나 버튼 주변에 그림자를 넣는 CSS 속성입니다. |
| `data-theme` | HTML 요소에 테마 이름 같은 사용자 지정 정보를 저장하는 속성입니다. |

## 4. JavaScript와 DOM 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| JavaScript | 웹페이지에 클릭, 입력, 데이터 요청 같은 동작을 추가하는 언어입니다. |
| DOM | 브라우저가 HTML을 읽고 만든 문서 구조입니다. JavaScript가 화면 요소를 찾고 바꾸는 데 사용합니다. |
| DOM 조작 | JavaScript로 글자, 속성, 클래스, 요소 내용을 바꾸는 일입니다. |
| `querySelector()` | CSS 선택자와 일치하는 첫 번째 요소를 찾습니다. |
| `querySelectorAll()` | CSS 선택자와 일치하는 모든 요소를 찾습니다. |
| `addEventListener()` | 특정 이벤트가 발생했을 때 실행할 함수를 연결합니다. |
| `textContent` | 요소 안의 글자를 읽거나 바꿉니다. |
| `innerHTML` | 요소 안의 HTML 내용을 읽거나 바꿉니다. |
| `classList` | 요소의 클래스를 추가, 삭제, 전환할 때 사용하는 객체입니다. |
| `classList.add()` | 클래스를 추가합니다. |
| `classList.remove()` | 클래스를 삭제합니다. |
| `classList.toggle()` | 클래스가 있으면 삭제하고 없으면 추가합니다. |
| `const` | 다시 다른 값을 넣지 않을 변수 선언 방식입니다. |
| `let` | 나중에 값을 바꿀 수 있는 변수 선언 방식입니다. |
| 화살표 함수 | `=>`를 사용해 함수를 짧게 작성하는 ES6 문법입니다. |
| 구조분해 할당 | 객체나 배열에서 필요한 값을 바로 꺼내 변수로 만드는 문법입니다. |
| 템플릿 리터럴 | 백틱으로 문자열을 감싸고 `${}`로 변수를 넣는 문법입니다. |
| `map()` | 배열의 모든 항목을 다른 값으로 바꾼 새 배열을 만듭니다. GitHub 저장소를 카드로 바꿀 때 사용합니다. |
| `filter()` | 조건에 맞는 항목만 골라 새 배열을 만듭니다. 특정 언어의 프로젝트만 보여 줄 때 사용합니다. |
| `forEach()` | 배열의 항목을 하나씩 순서대로 처리합니다. 여러 메뉴에 이벤트를 연결할 때 사용할 수 있습니다. |
| `event` | 클릭이나 제출 같은 이벤트에 대한 정보가 담긴 객체입니다. |
| `preventDefault()` | 브라우저가 원래 하려던 기본 동작을 막습니다. 폼이 페이지를 새로고침하지 않도록 할 때 사용합니다. |

## 5. 사용자 동작 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| 햄버거 메뉴 | 모바일 화면에서 메뉴를 버튼 하나로 열고 닫는 방식입니다. |
| 토글 | 한 번 누를 때마다 두 상태를 번갈아 바꾸는 동작입니다. 다크 모드가 예입니다. |
| 부드러운 스크롤 | 링크를 눌렀을 때 페이지가 목표 위치로 천천히 이동하는 효과입니다. |
| 스크롤 탑 버튼 | 페이지를 아래로 내린 뒤 버튼을 눌러 맨 위로 돌아가는 기능입니다. |
| 스크롤 이벤트 | 사용자가 페이지를 위아래로 움직일 때 발생하는 이벤트입니다. |
| `IntersectionObserver` | 요소가 화면에 들어오거나 나갈 때 감지하는 브라우저 기능입니다. 등장 애니메이션에 사용합니다. |
| `threshold` | `IntersectionObserver`가 요소를 얼마나 보았을 때 반응할지 정하는 기준입니다. `0.2`는 요소의 20%가 보일 때를 뜻합니다. |
| 폼 유효성 검사 | 입력값이 비어 있지 않은지, 이메일 형식이 맞는지 확인하는 과정입니다. |
| 오류 메시지 | 입력이 잘못되었을 때 사용자에게 알려 주는 문구입니다. |

## 6. 비동기 처리와 API 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| API | 다른 서비스의 데이터를 요청하거나 기능을 사용할 수 있게 만든 약속입니다. |
| GitHub API | GitHub의 저장소 정보 같은 데이터를 프로그램에서 가져오게 해 주는 API입니다. |
| 엔드포인트 | API에서 요청을 보낼 구체적인 주소입니다. |
| `fetch()` | 인터넷 주소로 데이터를 요청하는 JavaScript 기능입니다. |
| 비동기 처리 | 오래 걸리는 작업이 끝날 때까지 화면 전체를 멈추지 않고 작업을 처리하는 방식입니다. |
| `async` | 함수 안에서 비동기 작업을 사용할 수 있게 표시합니다. |
| `await` | 비동기 작업의 결과가 올 때까지 해당 함수의 다음 줄을 기다립니다. |
| `Promise` | 나중에 완료되거나 실패할 작업의 결과를 나타내는 객체입니다. |
| `try/catch` | 작업이 성공했을 때와 오류가 났을 때를 나누어 처리하는 문법입니다. |
| 로딩 상태 | 데이터를 기다리는 중인 상태입니다. ‘로딩 중…’이나 스피너를 표시합니다. |
| 성공 상태 | 데이터를 정상적으로 받은 상태입니다. 프로젝트 카드를 표시합니다. |
| 에러 상태 | 요청에 실패한 상태입니다. 오류 문구와 다시 시도 버튼을 표시합니다. |
| 빈 상태 | 요청은 성공했지만 표시할 데이터가 없는 상태입니다. |
| HTTP 상태 코드 | 서버가 요청 결과를 숫자로 알려 주는 값입니다. 403은 요청이 제한되었을 때 자주 나타납니다. |
| 레이트 리밋 | 일정 시간 동안 보낼 수 있는 요청 횟수 제한입니다. |

## 7. 저장과 배포 용어

| 용어 | 쉬운 설명 |
| --- | --- |
| `localStorage` | 브라우저에 작은 데이터를 저장하는 공간입니다. 다크 모드 설정을 저장할 때 사용합니다. |
| 새로고침 | 현재 페이지를 다시 불러오는 동작입니다. 저장된 테마가 유지되는지 확인할 때 사용합니다. |
| Git | 파일 변경 이력을 기록하는 버전 관리 도구입니다. |
| GitHub | Git 저장소를 온라인에 저장하고 다른 사람과 공유하는 서비스입니다. |
| 저장소(repository) | 프로젝트 파일과 변경 이력이 들어 있는 공간입니다. |
| GitHub Pages | GitHub 저장소의 웹 파일을 인터넷 사이트로 공개하는 기능입니다. |
| 배포 | 내 컴퓨터에서 만든 웹사이트를 다른 사람이 접속할 수 있는 서버에 올리는 과정입니다. |
| 배포 URL | 배포된 웹사이트에 접속할 수 있는 인터넷 주소입니다. |
| README | 프로젝트 설명, 사용 기술, 실행 방법, 배포 주소를 적는 안내 문서입니다. |
| 스크린샷 | 화면을 이미지로 저장한 자료입니다. 데스크톱, 모바일, 다크 모드 화면을 제출할 때 사용합니다. |
| Live Server | 파일을 저장하면 브라우저에 변경 내용을 바로 보여 주는 VS Code 확장 기능입니다. |

## 8. 미션의 핵심 흐름

하나의 기능은 다음 순서로 동작합니다.

```text
사용자 이벤트
    ↓
상태 변경
    ↓
DOM 업데이트
    ↓
화면 변화
```

예를 들어 다크 모드 버튼을 누르면 다음과 같이 동작합니다.

1. 사용자가 다크 모드 버튼을 클릭합니다.
2. JavaScript가 테마 상태를 밝은 모드에서 어두운 모드로 바꿉니다.
3. `data-theme="dark"`를 HTML에 적용하고 `localStorage`에 저장합니다.
4. CSS가 어두운 색상 변수를 적용해 화면을 바꿉니다.

이 흐름을 이해하면 React에서 배우는 상태, 이벤트, 렌더링 개념도 이해하기 쉬워집니다.


````


