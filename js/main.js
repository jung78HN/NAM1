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