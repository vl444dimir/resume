<template>
  <section class="inner-band">
    <div class="container">
      <template v-if="project">
        <NuxtLink to="/projects" class="back-link">← Projects</NuxtLink>
        <p class="project-card__role" style="margin-bottom: 10px;">{{ project.role }}</p>
        <h1 class="section-title" style="margin-bottom: 12px;"><span v-if="project.starred" class="project-star" aria-label="Featured">★</span>{{ project.title }}</h1>
        <p class="inner-sub" :style="project.award ? 'margin-bottom: 8px;' : ''">{{ project.subtitle }}</p>
        <p v-if="project.award" class="inner-sub" style="color: var(--black); font-weight: 700;">{{ project.award }}</p>

        <div class="detail-section">
          <p class="detail-label">About</p>
          <div class="detail-body">
            <p>{{ project.description }}</p>
            <p v-if="project.privateRepo" style="margin-top: 16px; color: var(--muted);">
              Private repository (NDA)
            </p>
            <p v-else style="margin-top: 16px;">
              <a :href="`https://github.com/${project.repo}`" target="_blank" rel="noopener noreferrer">
                github.com/{{ project.repo }}
              </a>
            </p>
            <p v-if="project.demoUrl" style="margin-top: 10px;">
              <a :href="project.demoUrl" target="_blank" rel="noopener noreferrer">
                Live Demo: {{ project.demoUrl.replace('https://', '') }}
              </a>
            </p>
          </div>
        </div>

        <div v-if="galleryImages.length" class="detail-section">
          <p class="detail-label">{{ project.imageLabel || 'Screenshot' }}</p>
          <div class="detail-gallery">
            <img
              v-for="(img, idx) in galleryImages"
              :key="idx"
              :src="img"
              :alt="`${project.title} ${idx + 1}`"
              class="detail-img"
              @click="lightboxImage = img"
            >
          </div>
        </div>

        <div v-if="project.pdf" class="detail-section">
          <p class="detail-label">Presentation</p>
          <div>
            <iframe :src="project.pdf" class="pdf-embed" title="Presentation"></iframe>
            <div class="detail-actions">
              <a :href="project.pdf" target="_blank" class="btn-outline-dark" download>Download PDF</a>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <p class="detail-label">Stack</p>
          <div class="project-tags">
            <span v-for="tech in project.stack" :key="tech" class="project-tag">{{ tech }}</span>
          </div>
        </div>

        <div class="detail-section">
          <p class="detail-label">Key features</p>
          <ul class="detail-list">
            <li v-for="(feature, i) in project.features" :key="i">{{ feature }}</li>
          </ul>
        </div>

        <div class="detail-section">
          <p class="detail-label">Source</p>
          <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
            <span v-if="project.privateRepo" style="color: var(--muted);">Private repository (NDA)</span>
            <a v-else :href="`https://github.com/${project.repo}`" target="_blank" rel="noopener noreferrer" class="btn-outline-dark">
              View on GitHub
            </a>
            <a v-if="project.demoUrl" :href="project.demoUrl" target="_blank" rel="noopener noreferrer" class="btn-outline-dark">
              Open Live Demo
            </a>
          </div>
        </div>
      </template>

      <template v-else>
        <NuxtLink to="/projects" class="back-link">← Projects</NuxtLink>
        <h1 class="section-title">Not found</h1>
        <p class="inner-sub">Project not found.</p>
      </template>
    </div>

    <div v-if="lightboxImage" class="lightbox-overlay" @click.self="lightboxImage = null">
      <button type="button" class="lightbox-close" aria-label="Close" @click="lightboxImage = null">×</button>
      <img :src="lightboxImage" :alt="project?.title || 'Screenshot'" class="lightbox-image">
    </div>
  </section>
</template>

<script setup lang="ts">
import { projects } from '~/composables/projects'

const route = useRoute()
const id = Number(route.params.id)
const project = computed(() => projects.find(p => p.id === id))

const galleryImages = computed(() => {
  if (project.value?.images?.length) return project.value.images
  if (project.value?.image) return [project.value.image]
  return []
})

const lightboxImage = ref<string | null>(null)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') lightboxImage.value = null
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
