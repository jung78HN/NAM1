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

menu.addEventListener('click', ({ target }) => {
  if (target instanceof Element && target.closest('a[href]')) closeMenu();
});
desktop.addEventListener('change', closeMenu);

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme = null;
try {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'dark' || storedTheme === 'light') chosenTheme = storedTheme;
} catch {
  // Storage may be disabled by the browser.
}
const currentTheme = () => chosenTheme ?? (systemTheme.matches ? 'dark' : 'light');
const renderTheme = () => {
  const theme = currentTheme();
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.querySelector('span').textContent = isDark ? '☀' : '☾';
};
themeToggle.addEventListener('click', () => {
  chosenTheme = currentTheme() === 'dark' ? 'light' : 'dark';
  renderTheme();
  try {
    localStorage.setItem('portfolio-theme', chosenTheme);
  } catch {
    // The current page can still switch themes.
  }
});
systemTheme.addEventListener('change', renderTheme);
renderTheme();

const renderScroll = () => {
  header.classList.toggle('scrolled', scrollY >= 60);
  toTop.hidden = scrollY < 300;
};
window.addEventListener('scroll', renderScroll, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
renderScroll();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, intersectionRatio, target }) => {
    if (isIntersecting && intersectionRatio >= 0.2) {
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
const projectFilter = select('#project-filter');
const languageSelect = select('#project-language');
let projectState = { status: 'loading', repositories: [], rateLimited: false, selectedLanguage: '' };

// Escape repository values before inserting them into HTML text.
const escapeCardText = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const projectCard = ({ name, description, language, html_url }) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <h3>${escapeCardText(name)}</h3>
    <p class="description">${escapeCardText(description || '저장소 설명이 없습니다.')}</p>
    <p class="language">${escapeCardText(language || '언어 정보 없음')}</p>
    <a>저장소 보기 ↗</a>
  `;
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
  const { status, repositories, rateLimited, selectedLanguage } = projectState;
  const messages = {
    loading: '프로젝트를 불러오는 중…',
    success: `공개 저장소 ${repositories.length}개`,
    empty: '표시할 프로젝트가 없습니다.',
    error: rateLimited
      ? 'GitHub 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.'
      : '프로젝트를 불러올 수 없습니다. 연결을 확인하고 다시 시도해 주세요.'
  };
  const visibleRepositories = selectedLanguage
    ? repositories.filter(({ language }) => language === selectedLanguage)
    : repositories;
  const cards = visibleRepositories.map(projectCard);
  projectFilter.hidden = status !== 'success' || languageSelect.options.length < 2;
  projects.replaceChildren(...cards);
  projects.setAttribute('aria-busy', String(status === 'loading'));
  projectStatus.textContent = status === 'success' && selectedLanguage
    ? `${selectedLanguage} 프로젝트 ${cards.length}개`
    : messages[status];
  retry.hidden = status !== 'error';
};

languageSelect.addEventListener('change', () => {
  projectState = { ...projectState, selectedLanguage: languageSelect.value };
  renderProjects();
});

const loadProjects = async () => {
  languageSelect.replaceChildren(new Option('전체', ''));
  projectState = { status: 'loading', repositories: [], rateLimited: false, selectedLanguage: '' };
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
    const languages = [...new Set(repositories.map(({ language }) => language).filter(Boolean))];
    languages.sort((first, second) => first.localeCompare(second));
    languageSelect.append(...languages.map((language) => new Option(language, language)));
    projectState = { ...projectState, status: repositories.length ? 'success' : 'empty', repositories };
    renderProjects();
  } catch {
    projectState = { ...projectState, status: 'error', repositories: [], rateLimited };
    renderProjects();
  }
};
retry.addEventListener('click', loadProjects);
loadProjects();

const form = select('#contact-form');
const formStatus = select('#form-status');
const sendButton = form.querySelector('button[type="submit"]');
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

const showFormStatus = (message, isError = false) => {
  formStatus.textContent = message;
  formStatus.classList.toggle('error', isError);
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    validateField(field);
    showFormStatus('');
  });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (sendButton.disabled) return;

  fields.forEach(validateField);
  const firstInvalid = fields.find((field) => fieldErrors.get(field));
  if (firstInvalid) {
    showFormStatus('');
    firstInvalid.focus();
    return;
  }

  const endpoint = form.dataset.formspreeEndpoint.trim();
  if (!/^https:\/\/formspree\.io\/f\/[a-z0-9]+\/?$/i.test(endpoint)) {
    showFormStatus('문의 전송 설정이 완료되지 않았습니다. 잠시 후 다시 시도해 주세요.', true);
    return;
  }

  sendButton.disabled = true;
  fields.forEach((field) => { field.readOnly = true; });
  showFormStatus('메시지를 보내는 중입니다…');

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error(`Formspree HTTP ${response.status}`);

    form.reset();
    showFormStatus('문의해 주셔서 감사합니다. 메시지가 접수되었습니다.');
  } catch {
    showFormStatus('메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.', true);
  } finally {
    fields.forEach((field) => { field.readOnly = false; });
    sendButton.disabled = false;
  }
});
sendButton.disabled = false;
