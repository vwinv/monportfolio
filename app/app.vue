<template>
  <div class="site" :lang="locale">
    <div class="grid-bg" aria-hidden="true"></div>

    <header class="nav" :class="{ scrolled: isScrolled }">
      <a href="#top" class="nav-logo">
        <span class="logo-bracket">&lt;</span>Aminata<span class="logo-slash">/</span><span class="logo-bracket">&gt;</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="#work">{{ t.nav.projects }}</a>
        <a href="#experience">{{ t.nav.experiences }}</a>
        <a href="#stack">{{ t.nav.skills }}</a>
        <a href="#about">{{ t.nav.profile }}</a>
        <a href="#contact">{{ t.nav.contact }}</a>
      </nav>
      <div class="nav-actions">
        <div class="lang-switch" role="group">
          <button type="button" :class="{ active: locale === 'fr' }" @click="setLocale('fr')">FR</button>
          <button type="button" :class="{ active: locale === 'en' }" @click="setLocale('en')">EN</button>
        </div>
      </div>
    </header>

    <main id="top">
      <!-- HERO -->
      <section class="hero">
        <div class="hero-media">
          <img
            src="/photos/portrait-sourire.jpg"
            alt="Ndeye Aminata Sow"
            class="hero-img"
          >
          <div class="hero-media-fade"></div>
        </div>

        <div class="hero-content">
          <p class="hero-status">
            <span class="status-dot"></span>
            {{ t.profile.available }}
          </p>
          <h1 class="hero-name">Ndeye Aminata Sow</h1>
          <p class="hero-role">
            <span class="role-prefix">const role =</span>
            <span class="role-value">"{{ currentRole }}"</span>
            <span class="cursor" aria-hidden="true"></span>
          </p>
          <p class="hero-headline">{{ t.profile.headline }}</p>
          <div class="hero-cta">
            <a href="#contact" class="btn btn-primary">{{ t.profile.contactCta }}</a>
            <a href="/cv.pdf" target="_blank" rel="noopener" class="btn btn-ghost">{{ t.profile.viewCv }}</a>
          </div>
          <div class="hero-meta">
            <span>{{ experienceYears }} {{ t.profile.yearsLabel }}</span>
            <span class="meta-sep">·</span>
            <span>{{ t.contact.location }}</span>
            <span class="meta-sep">·</span>
            <span>Flutter · Full Stack</span>
          </div>
        </div>

        <a href="#work" class="scroll-hint">
          <span>{{ t.profile.scroll }}</span>
          <span class="scroll-line"></span>
        </a>
      </section>

      <!-- WORK -->
      <section id="work" class="section work-section" data-reveal>
        <div class="section-head">
          <p class="section-index">01 — {{ t.nav.projects }}</p>
          <h2 class="section-title">{{ t.projects.title }}</h2>
          <p class="section-lead">{{ t.projects.intro }}</p>
        </div>

        <ul class="project-list">
          <li
            v-for="(project, index) in t.projects.items"
            :key="project.id"
            class="project-row"
            :class="{ open: openProject === project.id }"
          >
            <button
              type="button"
              class="project-trigger"
              @click="toggleProject(project.id)"
            >
              <span class="project-num">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="project-title">{{ project.title }}</span>
              <span class="project-techs">
                <span v-for="tech in project.technologies.slice(0, 3)" :key="tech">{{ tech }}</span>
              </span>
              <span class="project-toggle" aria-hidden="true">{{ openProject === project.id ? '−' : '+' }}</span>
            </button>
            <div v-show="openProject === project.id" class="project-panel">
              <p>{{ project.description }}</p>
              <ul class="feature-list">
                <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
              </ul>
            </div>
          </li>
        </ul>
      </section>

      <!-- EXPERIENCE -->
      <section id="experience" class="section experience-section" data-reveal>
        <div class="section-head">
          <p class="section-index">02 — {{ t.nav.experiences }}</p>
          <h2 class="section-title">{{ t.experiences.title }}</h2>
        </div>

        <div class="timeline">
          <article
            v-for="experience in t.experiences.items"
            :key="experience.company"
            class="timeline-item"
          >
            <div class="timeline-marker"></div>
            <div class="timeline-body">
              <div class="timeline-top">
                <h3>{{ experience.role }}</h3>
                <span class="company">@{{ experience.company }}</span>
                <span v-if="experience.period" class="period">{{ experience.period }}</span>
              </div>
              <p v-if="experience.project" class="timeline-project">
                {{ t.experiences.projectLabel }} → {{ experience.project }}
              </p>
              <ul>
                <li v-for="task in experience.tasks" :key="task">{{ task }}</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <!-- STACK -->
      <section id="stack" class="section stack-section" data-reveal>
        <div class="section-head">
          <p class="section-index">03 — {{ t.nav.skills }}</p>
          <h2 class="section-title">{{ t.skills.title }}</h2>
        </div>

        <div class="stack-grid">
          <div v-for="group in t.skills.groups" :key="group.category" class="stack-block">
            <h3>{{ group.category }}</h3>
            <ul>
              <li v-for="item in group.items" :key="item">
                <span class="code-hash">#</span>{{ item }}
              </li>
            </ul>
          </div>
        </div>

        <div class="soft-skills">
          <p class="soft-label">{{ t.skills.qualitiesTitle }}</p>
          <div class="soft-list">
            <span v-for="q in t.skills.qualities" :key="q">{{ q }}</span>
          </div>
        </div>
      </section>

      <!-- ABOUT + GALLERY -->
      <section id="about" class="section about-section" data-reveal>
        <div class="section-head">
          <p class="section-index">04 — {{ t.nav.profile }}</p>
          <h2 class="section-title">{{ t.profile.galleryTitle }}</h2>
        </div>

        <div class="about-layout">
          <p class="about-text">
            {{ t.profile.description.replace('{years}', String(experienceYears)) }}
          </p>
          <div class="about-gallery">
            <figure>
              <img src="/photos/portrait-laptop.jpg" alt="Ndeye Aminata Sow au travail" loading="lazy">
            </figure>
            <figure>
              <img src="/photos/portrait-assise.jpg" alt="Ndeye Aminata Sow" loading="lazy">
            </figure>
            <figure>
              <img src="/photos/portrait-confiante.jpg" alt="Ndeye Aminata Sow" loading="lazy">
            </figure>
          </div>
        </div>

        <div class="edu-row">
          <div v-for="item in t.education.items" :key="item.title" class="edu-item">
            <p v-if="item.period" class="edu-period">{{ item.period }}</p>
            <h3>{{ item.title }}</h3>
            <p class="edu-school">{{ item.school }}</p>
          </div>
          <div class="edu-item langues">
            <h3>{{ t.education.languagesTitle }}</h3>
            <div v-for="lang in t.education.languages" :key="lang.name" class="lang-row">
              <span>{{ lang.name }}</span>
              <span class="lang-level">{{ lang.level }}</span>
              <span class="lang-bars" aria-hidden="true">
                <i v-for="n in 5" :key="n" :class="{ on: n <= lang.score }"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="section contact-section" data-reveal>
        <div class="section-head">
          <p class="section-index">05 — {{ t.nav.contact }}</p>
          <h2 class="section-title">{{ t.contact.title }}</h2>
          <p class="section-lead">{{ t.contact.text }}</p>
        </div>

        <div class="contact-terminal">
          <div class="term-bar">
            <span></span><span></span><span></span>
            <code>contact.sh</code>
          </div>
          <div class="term-body">
            <p><span class="term-prompt">$</span> echo $EMAIL</p>
            <p class="term-out">
              <a href="mailto:aminasow98@gmail.com">aminasow98@gmail.com</a>
            </p>
            <p><span class="term-prompt">$</span> open linkedin</p>
            <p class="term-out">
              <a href="https://www.linkedin.com/in/ndeye-aminata-sow-8b4581144" target="_blank" rel="noopener">
                linkedin.com/in/ndeye-aminata-sow
              </a>
            </p>
            <p><span class="term-prompt">$</span> pwd</p>
            <p class="term-out">{{ t.contact.location }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p class="footer-code">// {{ t.footer.slogan }}</p>
      <p>© {{ currentYear }} Ndeye Aminata Sow — {{ t.footer.rights }}</p>
    </footer>
  </div>
</template>

<script setup>
const experienceYears = 6
const currentYear = new Date().getFullYear()
const { locale, t, setLocale, initLocale } = useLocale()

const isScrolled = ref(false)
const openProject = ref(null)
const roleIndex = ref(0)
const currentRole = computed(() => t.value.profile.roles[roleIndex.value] ?? 'Flutter')

function toggleProject(id) {
  openProject.value = openProject.value === id ? null : id
}

let roleTimer
let observer

function onScroll() {
  isScrolled.value = window.scrollY > 24
}

function setupReveal() {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )
  // Only observe section-level nodes (no Vue class rebind conflicts)
  document.querySelectorAll('section[data-reveal]').forEach((el) => observer.observe(el))
}

onMounted(() => {
  initLocale()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  setupReveal()
  roleTimer = window.setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % t.value.profile.roles.length
  }, 2400)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (roleTimer) clearInterval(roleTimer)
  observer?.disconnect()
})

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  title: 'Ndeye Aminata Sow — Flutter & Full Stack Developer',
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap',
    },
  ],
}))
</script>

<style>
:root {
  --ink: #0e1110;
  --ink-soft: #2a302e;
  --muted: #6b756f;
  --paper: #f4f6f4;
  --paper-2: #e8ece9;
  --line: #d5d8d5;
  --accent: #0f8f6f;
  --accent-2: #0b6b54;
  --term: #121816;
  --term-green: #3dd68c;
  --radius: 2px;
  --font: 'Space Grotesk', sans-serif;
  --mono: 'IBM Plex Mono', ui-monospace, monospace;
  --max: 1120px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font);
  color: var(--ink);
  background: var(--paper);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

button {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
}

.site {
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
}

.grid-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(14, 17, 16, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(14, 17, 16, 0.035) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
}

/* NAV */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.5rem;
  transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  border-bottom: 1px solid transparent;
}

.nav.scrolled {
  background: rgba(244, 246, 244, 0.88);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--paper-2);
}

.nav-logo {
  font-family: var(--mono);
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: -0.02em;
}

.logo-bracket,
.logo-slash {
  color: var(--accent);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-soft);
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: var(--accent);
}

.lang-switch {
  display: inline-flex;
  border: 1px solid var(--ink);
  overflow: hidden;
}

.lang-switch button {
  padding: 0.35rem 0.65rem;
  font-family: var(--mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.lang-switch button.active {
  background: var(--ink);
  color: var(--paper);
}

/* HERO */
.hero {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: stretch;
}

.hero-media {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: var(--ink);
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  animation: heroZoom 12s ease-out forwards;
}

@keyframes heroZoom {
  from { transform: scale(1.08); }
  to { transform: scale(1); }
}

.hero-media-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 55%, var(--paper) 100%);
  pointer-events: none;
}

.hero-content {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 7rem 3rem 5rem 2rem;
  background: var(--paper);
}

.hero-status {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--accent-2);
  margin-bottom: 1.5rem;
  animation: fadeUp 0.7s ease both;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 1px;
  animation: pulse 1.8s ease infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.hero-name {
  font-size: clamp(3rem, 7vw, 5.5rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.04em;
  margin-bottom: 1.25rem;
  animation: fadeUp 0.7s 0.08s ease both;
}

.hero-role {
  font-family: var(--mono);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  min-height: 1.5em;
  animation: fadeUp 0.7s 0.16s ease both;
}

.role-prefix {
  color: var(--muted);
}

.role-value {
  color: var(--accent-2);
  font-weight: 500;
}

.cursor {
  display: inline-block;
  width: 8px;
  height: 1.05em;
  background: var(--accent);
  margin-left: 2px;
  vertical-align: text-bottom;
  animation: blink 1s steps(1) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.hero-headline {
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  font-weight: 500;
  line-height: 1.35;
  max-width: 28ch;
  color: var(--ink-soft);
  margin-bottom: 2rem;
  animation: fadeUp 0.7s 0.24s ease both;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
  animation: fadeUp 0.7s 0.32s ease both;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.4rem;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: -0.01em;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.btn-primary {
  background: var(--ink);
  color: var(--paper);
}

.btn-primary:hover {
  background: var(--accent);
  transform: translateY(-2px);
}

.btn-ghost {
  border: 1px solid var(--ink);
  background: transparent;
}

.btn-ghost:hover {
  background: var(--ink);
  color: var(--paper);
  transform: translateY(-2px);
}

.hero-meta {
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  animation: fadeUp 0.7s 0.4s ease both;
}

.meta-sep {
  opacity: 0.5;
}

.scroll-hint {
  position: absolute;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--mono);
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  z-index: 2;
}

.scroll-line {
  width: 1px;
  height: 48px;
  background: linear-gradient(to bottom, var(--accent), transparent);
  animation: scrollPulse 1.6s ease infinite;
}

@keyframes scrollPulse {
  0% { transform: scaleY(0.4); transform-origin: top; opacity: 0.4; }
  50% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(0.4); transform-origin: bottom; opacity: 0.4; }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}

/* SECTIONS */
.section {
  position: relative;
  z-index: 1;
  padding: 6.5rem 1.5rem;
  max-width: var(--max);
  margin: 0 auto;
}

.section-head {
  margin-bottom: 3rem;
  max-width: 640px;
}

.section-index {
  font-family: var(--mono);
  font-size: 0.75rem;
  color: var(--accent-2);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.section-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.section-lead {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 48ch;
}

[data-reveal] {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* PROJECTS */
.work-section {
  border-top: 1px solid var(--paper-2);
}

.project-list {
  border-top: 1px solid var(--ink);
}

.project-row {
  border-bottom: 1px solid var(--ink);
}

.project-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 3rem 1fr auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1.35rem 0.25rem;
  text-align: left;
  transition: background 0.2s ease;
}

.project-trigger:hover {
  background: rgba(15, 143, 111, 0.06);
}

.project-num {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--muted);
}

.project-title {
  font-size: clamp(1rem, 2vw, 1.25rem);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.project-techs {
  display: none;
  gap: 0.5rem;
  font-family: var(--mono);
  font-size: 0.7rem;
  color: var(--muted);
}

.project-techs span {
  border: 1px solid var(--paper-2);
  padding: 0.2rem 0.45rem;
}

.project-toggle {
  font-family: var(--mono);
  font-size: 1.25rem;
  color: var(--accent);
  width: 1.5rem;
  text-align: center;
}

.project-panel {
  padding: 0 0.25rem 1.5rem 4rem;
  animation: fadeUp 0.35s ease both;
}

.project-panel > p {
  color: var(--ink-soft);
  margin-bottom: 1rem;
  max-width: 60ch;
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.4rem 1.5rem;
}

.feature-list li {
  position: relative;
  padding-left: 1rem;
  font-size: 0.92rem;
  color: var(--muted);
}

.feature-list li::before {
  content: '›';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: 700;
}

/* EXPERIENCE */
.experience-section {
  background: var(--ink);
  color: var(--paper);
  max-width: none;
  padding-left: max(1.5rem, calc((100% - var(--max)) / 2 + 1.5rem));
  padding-right: max(1.5rem, calc((100% - var(--max)) / 2 + 1.5rem));
}

.experience-section .section-index {
  color: var(--term-green);
}

.experience-section .section-title {
  color: #fff;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  border-left: 1px solid rgba(255, 255, 255, 0.15);
  padding-left: 1.75rem;
  max-width: 760px;
}

.timeline-item {
  position: relative;
}

.timeline-marker {
  position: absolute;
  left: -2.05rem;
  top: 0.35rem;
  width: 9px;
  height: 9px;
  background: var(--term-green);
}

.timeline-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.timeline-top h3 {
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}

.company {
  font-family: var(--mono);
  font-size: 0.85rem;
  color: var(--term-green);
}

.period {
  font-family: var(--mono);
  font-size: 0.75rem;
  color: rgba(244, 246, 244, 0.55);
  margin-left: auto;
}

.timeline-project {
  font-size: 0.95rem;
  color: rgba(244, 246, 244, 0.65);
  margin-bottom: 0.85rem;
}

.timeline-body ul li {
  position: relative;
  padding-left: 1rem;
  margin-bottom: 0.4rem;
  color: rgba(244, 246, 244, 0.78);
  font-size: 0.95rem;
}

.timeline-body ul li::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--term-green);
  font-size: 0.75rem;
}

/* STACK */
.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem 1.5rem;
  margin-bottom: 3rem;
}

.stack-block h3 {
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-2);
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--paper-2);
}

.stack-block li {
  font-size: 0.95rem;
  margin-bottom: 0.45rem;
  color: var(--ink-soft);
}

.code-hash {
  color: var(--accent);
  font-family: var(--mono);
  margin-right: 0.35rem;
  opacity: 0.7;
}

.soft-skills {
  border-top: 1px solid var(--paper-2);
  padding-top: 2rem;
}

.soft-label {
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 1rem;
}

.soft-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 0.65rem;
}

.soft-list span {
  font-family: var(--mono);
  font-size: 0.8rem;
  padding: 0.4rem 0.7rem;
  border: 1px solid var(--ink);
  color: var(--ink-soft);
}

/* ABOUT */
.about-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
  margin-bottom: 3.5rem;
}

.about-text {
  font-size: 1.15rem;
  line-height: 1.7;
  color: var(--ink-soft);
  max-width: 58ch;
}

.about-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
  width: 100%;
}

.about-gallery figure {
  margin: 0;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  background: var(--paper-2);
  isolation: isolate;
}

.about-gallery img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  border-radius: 12px;
  transition: transform 0.35s ease;
}

.about-gallery figure:hover img {
  transform: scale(1.02);
}

.edu-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  border-top: 1px solid var(--paper-2);
  padding-top: 2.5rem;
}

.edu-item h3 {
  font-size: 1rem;
  margin-bottom: 0.45rem;
  letter-spacing: -0.01em;
  line-height: 1.35;
}

.edu-period {
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--accent-2);
  margin-bottom: 0.4rem;
  letter-spacing: 0.04em;
}

.edu-school {
  font-size: 0.9rem;
  color: var(--muted);
}

.edu-item p {
  font-size: 0.92rem;
  color: var(--muted);
}

.lang-row {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 0.65rem;
  font-size: 0.85rem;
}

.lang-level {
  color: var(--muted);
  font-size: 0.75rem;
}

.lang-bars {
  display: flex;
  gap: 3px;
}

.lang-bars i {
  width: 10px;
  height: 10px;
  background: var(--paper-2);
  display: block;
}

.lang-bars i.on {
  background: var(--accent);
}

/* CONTACT */
.contact-section {
  padding-bottom: 5rem;
}

.contact-terminal {
  background: var(--term);
  color: #cfe7d8;
  max-width: 640px;
  border: 1px solid #1e2a24;
  overflow: hidden;
}

.term-bar {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.75rem 1rem;
  background: #1a221e;
  border-bottom: 1px solid #243029;
}

.term-bar span {
  width: 10px;
  height: 10px;
  background: #3a4a42;
}

.term-bar code {
  margin-left: auto;
  font-family: var(--mono);
  font-size: 0.7rem;
  color: #7a9486;
}

.term-body {
  padding: 1.25rem 1.25rem 1.5rem;
  font-family: var(--mono);
  font-size: 0.88rem;
  line-height: 1.9;
}

.term-prompt {
  color: var(--term-green);
  margin-right: 0.5rem;
}

.term-out {
  color: #9ecbb0;
  padding-left: 1.15rem;
  margin-bottom: 0.75rem;
}

.term-out a {
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  transition: border-color 0.2s ease, color 0.2s ease;
}

.term-out a:hover {
  color: var(--term-green);
  border-bottom-color: var(--term-green);
}

/* FOOTER */
.footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--paper-2);
  padding: 2rem 1.5rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
}

.footer-code {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--accent-2);
  margin-bottom: 0.5rem;
}

/* RESPONSIVE */
@media (min-width: 900px) {
  .project-techs {
    display: flex;
  }
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-media {
    min-height: 55vh;
    order: -1;
  }

  .hero-media-fade {
    background: linear-gradient(180deg, transparent 50%, var(--paper) 100%);
  }

  .hero-content {
    padding: 2.5rem 1.5rem 4rem;
  }

  .scroll-hint {
    display: none;
  }

  .nav-links {
    display: none;
  }

  .about-layout,
  .edu-row {
    grid-template-columns: 1fr;
  }

  .about-gallery {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.65rem;
  }

  .about-gallery figure,
  .about-gallery img {
    border-radius: 10px;
  }

  .project-panel {
    padding-left: 0.25rem;
  }

  .project-trigger {
    grid-template-columns: 2.5rem 1fr auto;
  }
}

@media (max-width: 560px) {
  .hero-name {
    font-size: 2.4rem;
  }

  .about-gallery {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.45rem;
  }

  .about-gallery figure,
  .about-gallery img {
    border-radius: 8px;
  }

  .lang-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
