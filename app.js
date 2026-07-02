// ===== ПРИЛОЖЕНИЕ =====

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  renderJokes();
  renderStories();
  renderTypes();
  renderMemes();
  initTest();
  initQuotes();
  initScrollAnimations();
  initMoreJokes();
});

// ===== Навигация =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}

// ===== Счётчики =====
function initCounters() {
  const targets = [
    { el: document.getElementById('counterJokes'), val: JOKES.length },
    { el: document.getElementById('counterStories'), val: STORIES.length },
    { el: document.getElementById('counterTypes'), val: TYPES.length }
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        targets.forEach(t => animateCounter(t.el, t.val));
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(document.querySelector('.hero-stats'));
}

function animateCounter(el, target) {
  let current = 0;
  const step = Math.max(1, Math.floor(target / 30));
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = current;
  }, 40);
}

// ===== Анекдоты =====
let currentJokePage = 0;
const JOKES_PER_PAGE = 6;

function renderJokes() {
  const grid = document.getElementById('jokesGrid');
  grid.innerHTML = '';

  const start = 0;
  const end = Math.min((currentJokePage + 1) * JOKES_PER_PAGE, JOKES.length);
  const jokesToShow = JOKES.slice(start, end);

  jokesToShow.forEach((joke, i) => {
    const card = document.createElement('div');
    card.className = 'joke-card fade-in';
    card.innerHTML = `
      <div class="joke-emoji">${joke.emoji}</div>
      <p class="joke-text">${joke.text}</p>
      <p class="joke-punchline">${joke.punchline}</p>
      <div class="joke-rating">
        <button onclick="rateJoke(this, 'like')" title="Смешно!">😂</button>
        <button onclick="rateJoke(this, 'fire')" title="Огонь!">🔥</button>
        <button onclick="rateJoke(this, 'skull')" title="Помираю!">💀</button>
        <span class="count" id="jokeCount${i}">0</span>
      </div>
    `;
    grid.appendChild(card);

    setTimeout(() => card.classList.add('visible'), i * 100);
  });
}

function initMoreJokes() {
  const btn = document.getElementById('moreJokesBtn');
  btn.addEventListener('click', () => {
    const maxPages = Math.ceil(JOKES.length / JOKES_PER_PAGE) - 1;
    if (currentJokePage < maxPages) {
      currentJokePage++;
      renderJokes();
      if (currentJokePage >= maxPages) {
        btn.textContent = 'Показать сначала 🔄';
      }
    } else {
      currentJokePage = 0;
      renderJokes();
      btn.textContent = 'Ещё анекдоты! 🔄';
    }
  });
}

const jokeRatings = {};
function rateJoke(btn, type) {
  btn.classList.toggle('active');
  const countEl = btn.parentElement.querySelector('.count');
  let count = parseInt(countEl.textContent);
  if (btn.classList.contains('active')) {
    countEl.textContent = count + 1;
  } else {
    countEl.textContent = Math.max(0, count - 1);
  }
}

// ===== Истории =====
function renderStories() {
  const list = document.getElementById('storiesList');

  STORIES.forEach((story, i) => {
    const card = document.createElement('div');
    card.className = 'story-card fade-in';
    card.innerHTML = `
      <div class="story-header">
        <div class="story-avatar">${story.avatar}</div>
        <div class="story-meta">
          <div class="story-author">${story.author}</div>
          <div class="story-date">${story.date}</div>
        </div>
      </div>
      <h3 class="story-title">${story.title}</h3>
      <p class="story-text">${story.text}</p>
      <div class="story-tags">
        ${story.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    `;
    list.appendChild(card);
  });
}

// ===== Типы =====
function renderTypes() {
  const grid = document.getElementById('typesGrid');

  TYPES.forEach(type => {
    const card = document.createElement('div');
    card.className = 'type-card fade-in';
    card.innerHTML = `
      <div class="type-icon">${type.icon}</div>
      <h3 class="type-name">${type.name}</h3>
      <p class="type-desc">${type.desc}</p>
      <div class="type-score">${type.score}</div>
    `;
    grid.appendChild(card);
  });
}

// ===== Мемы =====
function renderMemes() {
  const grid = document.getElementById('memesGrid');

  MEMES.forEach(meme => {
    const card = document.createElement('div');
    card.className = 'meme-card fade-in';
    card.innerHTML = `
      <div class="meme-image">
        <span>${meme.emoji}</span>
        <div class="meme-text-overlay">${meme.overlay}</div>
      </div>
      <p class="meme-caption">${meme.caption}</p>
    `;
    grid.appendChild(card);
  });
}

// ===== Тест =====
let testStep = 0;
let testScore = 0;

function initTest() {
  renderTestQuestion();
}

function renderTestQuestion() {
  const container = document.getElementById('testContent');
  const progressBar = document.getElementById('progressBar');

  if (testStep >= TEST_QUESTIONS.length) {
    showTestResult();
    return;
  }

  const q = TEST_QUESTIONS[testStep];
  const progress = ((testStep) / TEST_QUESTIONS.length) * 100;
  progressBar.style.width = progress + '%';

  container.innerHTML = `
    <span class="test-question-number">Вопрос ${testStep + 1} из ${TEST_QUESTIONS.length}</span>
    <h3 class="test-question">${q.question}</h3>
    <div class="test-options">
      ${q.options.map((opt, i) => `
        <button class="test-option" onclick="selectAnswer(${opt.points}, this)">
          ${opt.text}
        </button>
      `).join('')}
    </div>
  `;
}

function selectAnswer(points, btn) {
  const options = btn.parentElement.querySelectorAll('.test-option');
  options.forEach(o => o.disabled = true);
  btn.classList.add('selected');

  testScore += points;
  testStep++;

  setTimeout(renderTestQuestion, 600);
}

function showTestResult() {
  const container = document.getElementById('testContent');
  const progressBar = document.getElementById('progressBar');
  progressBar.style.width = '100%';

  const result = TEST_RESULTS.find(r => testScore >= r.min && testScore <= r.max)
    || TEST_RESULTS[TEST_RESULTS.length - 1];

  const percent = Math.min(100, Math.round((testScore / 49) * 100));

  container.innerHTML = `
    <div class="test-result">
      <div class="test-result-icon">${result.icon}</div>
      <h3 class="test-result-title">${result.title}</h3>
      <p class="test-result-text">${result.text}</p>
      <div class="test-result-meter">
        <div class="test-result-fill" id="resultFill"></div>
      </div>
      <p class="test-result-percent">Уровень коллекционирования: ${percent}%</p>
      <button class="btn btn-secondary" onclick="resetTest()">Пройти ещё раз 🔄</button>
    </div>
  `;

  setTimeout(() => {
    document.getElementById('resultFill').style.width = percent + '%';
  }, 100);
}

function resetTest() {
  testStep = 0;
  testScore = 0;
  renderTestQuestion();
}

// ===== Цитаты =====
function initQuotes() {
  showRandomQuote();
  document.getElementById('newQuoteBtn').addEventListener('click', showRandomQuote);
}

function showRandomQuote() {
  const quoteEl = document.getElementById('dailyQuote');
  const randomIndex = Math.floor(Math.random() * QUOTES.length);
  quoteEl.textContent = `"${QUOTES[randomIndex]}"`;

  quoteEl.style.opacity = 0;
  quoteEl.style.transform = 'translateY(10px)';
  setTimeout(() => {
    quoteEl.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    quoteEl.style.opacity = 1;
    quoteEl.style.transform = 'translateY(0)';
  }, 50);
}

// ===== Scroll-анимации =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Re-observe dynamically added elements periodically
  setInterval(() => {
    document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
  }, 1000);
}
