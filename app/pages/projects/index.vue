<template>
  <section class="inner-band">
    <div class="container">
      <NuxtLink to="/" class="back-link">← Home</NuxtLink>
      <h1 class="section-title">Projects</h1>
      <p class="inner-sub">{{ sortedProjects.length }} projects — from agro monitoring to ML courses, GPS tracking to antifraud.</p>

      <div class="projects-grid">
        <NuxtLink
          v-for="(project, i) in sortedProjects"
          :key="project.id"
          :to="`/projects/${project.id}`"
          class="project-card is-visible"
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
</template>

<script setup lang="ts">
import { getSortedProjects } from '~/composables/projects'

const sortedProjects = computed(() => getSortedProjects())
</script>
