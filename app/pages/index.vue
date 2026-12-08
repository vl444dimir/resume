<template>
  <div>
    <!-- HERO BAND (BLACK) -->
    <header class="hero">
      <div class="container">
        <nav class="hero-nav" aria-label="Primary">
          <NuxtLink to="/" class="brand-stamp">
            <span>Vladimir</span>
          </NuxtLink>

          <div class="menu-wrap">
            <button type="button" class="menu-tab" :aria-expanded="String(menuOpen)" aria-controls="menuDropdown" @click.stop="menuOpen = !menuOpen">
              <span>Menu</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div id="menuDropdown" class="menu-dropdown" :class="{ 'is-open': menuOpen }" role="menu">
              <a href="#home" role="menuitem" @click="menuOpen = false">Home</a>
              <NuxtLink to="/projects" role="menuitem" @click="menuOpen = false">Projects</NuxtLink>
              <a href="#stack" role="menuitem" @click="menuOpen = false">Stack</a>
              <a href="/resume/" role="menuitem" @click="menuOpen = false">Resume</a>
              <a href="https://github.com/vl444dimir" target="_blank" rel="noopener noreferrer" role="menuitem" @click="menuOpen = false">GitHub</a>
              <a href="#contact" role="menuitem" @click="menuOpen = false">Contact</a>
            </div>
          </div>
        </nav>

        <div class="hero-body">
          <div class="hero-main">
            <h1 class="hero-headline">
              <span class="line-mask"><span class="line-reveal line-reveal--1">Full-Stack</span></span>
              <span class="line-mask"><span class="line-reveal line-reveal--2">Developer</span></span>
            </h1>
            <p class="hero-location">Petropavlovsk, Kazakhstan</p>

            <p class="hero-summary">
              React · FastAPI · Java Spring Boot · PHP Yii3 · PostgreSQL — Building web platforms, IoT systems, mobile apps, and AI solutions.
            </p>

            <div class="hero-actions">
              <NuxtLink to="/projects" class="btn-primary"><span>View Projects</span></NuxtLink>
              <a href="/resume/" class="btn-secondary">Resume</a>
              <a href="https://github.com/vl444dimir" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                <span>GitHub</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="8 7 17 7 17 16"></polyline>
                </svg>
              </a>
            </div>
          </div>

          <aside class="portrait-slot" aria-label="Portrait of Vladimir">
            <img src="/images/photo_2026-07-07_11-57-02.jpg" alt="Vladimir">
          </aside>
        </div>
      </div>
    </header>

    <!-- PROJECTS BAND (WHITE) -->
    <section id="projects" class="projects-band" aria-labelledby="projects-title">
      <div class="container">
        <h2 id="projects-title" class="section-title">Selected Projects</h2>

        <div class="projects-grid">
          <NuxtLink
            v-for="(project, i) in allProjects"
            :key="project.id"
            :to="`/projects/${project.id}`"
            class="project-card"
            :class="{ 'project-card--right': i % 2 === 1 }"
          >
            <div class="project-card__inner">
              <div class="project-card__head">
                <div class="project-card__meta">
                  <span class="project-card__panel-num">
                    {{ String(i + 1).padStart(2, '0') }}
                    <template v-if="project.privateRepo"> · NDA</template>
                    <template v-else-if="project.demoUrl"> · PUBLIC · LIVE</template>
                  </span>
                  <span class="project-card__role">{{ project.role }}</span>
                  <span v-if="project.award" class="project-card__role" style="color: var(--black); font-weight: 700;">{{ project.award }}</span>
                </div>
                <span class="plus-square" aria-hidden="true"><span>+</span></span>
              </div>
              <h3 class="project-card__title"><span v-if="project.starred" class="project-star" aria-label="Featured">★</span>{{ project.title }} - {{ project.subtitle }}</h3>
              <p class="project-card__desc">{{ project.description }}</p>
              <div class="project-card__footer">
                <div class="project-tags">
                  <span v-for="tech in project.stack" :key="tech" class="project-tag">{{ tech }}</span>
                </div>
                <span class="project-details-link">Details →</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- TECH STACK BAND (BLACK) -->
    <section id="stack" class="stack-band" aria-labelledby="stack-title">
      <div class="container">
        <h2 id="stack-title" class="section-title">Tech Stack</h2>
        <p class="stack-intro">Organized by layer — from interface to infrastructure.</p>

        <div class="stack-grid">
          <div class="stack-tile" style="transition-delay: 0ms;">
            <h3 class="stack-tile__label">Frontend</h3>
            <ul class="stack-tile__list">
              <li>React 18 / 19</li>
              <li>Next.js 14</li>
              <li>TypeScript</li>
              <li>Vite</li>
              <li>Ant Design</li>
              <li>Tailwind CSS</li>
              <li>Leaflet</li>
              <li>MapLibre GL</li>
              <li>Recharts</li>
              <li>WebGL2</li>
              <li>Vue (Nuxt)</li>
            </ul>
          </div>

          <div class="stack-tile stack-tile--short" style="transition-delay: 70ms;">
            <h3 class="stack-tile__label">Mobile</h3>
            <ul class="stack-tile__list">
              <li>React Native</li>
              <li>Expo</li>
              <li>Flutter 3</li>
              <li>Dart</li>
            </ul>
          </div>

          <div class="stack-tile" style="transition-delay: 140ms;">
            <h3 class="stack-tile__label">Backend</h3>
            <ul class="stack-tile__list">
              <li>Python FastAPI</li>
              <li>SQLAlchemy 2</li>
              <li>Java Spring Boot</li>
              <li>PHP Yii 3 / Symfony</li>
              <li>Node.js</li>
              <li>JWT / OAuth</li>
              <li>REST API / SSE</li>
              <li>WebSocket</li>
              <li>Telegram Bot API</li>
            </ul>
          </div>

          <div class="stack-tile stack-tile--stagger-offset" style="transition-delay: 210ms;">
            <h3 class="stack-tile__label">Tools</h3>
            <ul class="stack-tile__list">
              <li>Git / GitHub</li>
              <li>GitHub Actions (CI/CD)</li>
              <li>Pytest / Vitest</li>
              <li>Playwright (E2E)</li>
              <li>PHPUnit / Codeception</li>
              <li>Gradle / PSalm</li>
              <li>Figma / Netlify</li>
            </ul>
          </div>

          <div class="stack-tile" style="transition-delay: 280ms;">
            <h3 class="stack-tile__label">Database &amp; Infra</h3>
            <ul class="stack-tile__list">
              <li>PostgreSQL</li>
              <li>PostGIS</li>
              <li>MySQL</li>
              <li>Redis</li>
              <li>Docker Compose</li>
              <li>Nginx</li>
              <li>Alembic</li>
            </ul>
          </div>

          <div class="stack-tile" style="transition-delay: 350ms;">
            <h3 class="stack-tile__label">AI &amp; IoT</h3>
            <ul class="stack-tile__list">
              <li>YOLOv8</li>
              <li>MCP (Model Context Protocol)</li>
              <li>Agentic AI / LLM</li>
              <li>k-means / Naive Bayes</li>
              <li>Gymnasium (RL)</li>
              <li>Sentinel Hub</li>
              <li>pandas / numpy</li>
              <li>TCP Binary</li>
              <li>GPS Tracking</li>
              <li>Geofencing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT & FOOTER BAND (WHITE) -->
    <section id="contact" class="contact-band" aria-labelledby="contact-title">
      <div class="container">
        <h2 id="contact-title" class="section-title">Contact</h2>

        <div id="contactLines" class="contact-lines">
          <span class="contact-line-mask"><span class="contact-line">Open for Full-Stack, IoT, and Enterprise roles.</span></span>
          <span class="contact-line-mask"><span class="contact-line contact-line--2">Available for contract and full-time positions.</span></span>
          <span class="contact-line-mask"><span class="contact-line contact-line--3">Remote or on-site — Central Asia, EU, CIS.</span></span>
        </div>

        <div id="contactCircles" class="contact-circles">
          <a href="https://github.com/vl444dimir" target="_blank" rel="noopener noreferrer" class="contact-circle" aria-label="GitHub profile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="8 7 17 7 17 16"></polyline>
            </svg>
          </a>
          <a href="mailto:hohiku5@gmail.com" class="contact-circle" aria-label="Send email to hohiku5@gmail.com">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14"></rect>
              <polyline points="3 7 12 13 21 7"></polyline>
            </svg>
          </a>
        </div>

        <footer class="site-footer">
          <div class="footer-col">
            <div class="footer-item">
              <span class="footer-label">Location</span>
              <span class="footer-value">Petropavlovsk, Kazakhstan</span>
            </div>
            <div class="footer-item">
              <span class="footer-label">Phone</span>
              <a href="tel:+77750690804" class="footer-value">+7 775 069 08 04</a>
            </div>
          </div>

          <div class="footer-col">
            <div class="footer-item">
              <span class="footer-label">Email</span>
              <a href="mailto:hohiku5@gmail.com" class="footer-value">hohiku5@gmail.com</a>
            </div>
            <div class="footer-item">
              <span class="footer-label">GitHub</span>
              <a href="https://github.com/vl444dimir" target="_blank" rel="noopener noreferrer" class="footer-value">github.com/vl444dimir</a>
            </div>
          </div>

          <div class="footer-col footer-col--right">
            <span class="footer-copyright">2026 Vladimir – Full-Stack Developer</span>
          </div>
        </footer>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { getSortedProjects } from '~/composables/projects'

const allProjects = computed(() => getSortedProjects())
const menuOpen = ref(false)

let observer: IntersectionObserver | null = null

function onDocClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (target && !target.closest('.menu-wrap')) {
    menuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  const targets = [
    ...document.querySelectorAll('.project-card'),
    ...document.querySelectorAll('.stack-tile'),
    document.getElementById('contactLines'),
    document.getElementById('contactCircles')
  ].filter((el): el is HTMLElement => Boolean(el))

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    targets.forEach(el => observer?.observe(el))
  } else {
    targets.forEach(el => el.classList.add('is-visible'))
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  observer?.disconnect()
})
</script>
