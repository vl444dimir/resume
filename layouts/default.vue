<template>
  <div id="home">
    <header v-if="route.path !== '/'" class="hero" style="min-height: auto; padding-bottom: 24px;">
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
              <NuxtLink to="/" role="menuitem" @click="menuOpen = false">Home</NuxtLink>
              <NuxtLink to="/projects" role="menuitem" @click="menuOpen = false">Projects</NuxtLink>
              <a href="/resume/" role="menuitem" @click="menuOpen = false">Resume</a>
              <a href="https://github.com/vl444dimir" target="_blank" rel="noopener noreferrer" role="menuitem" @click="menuOpen = false">GitHub</a>
            </div>
          </div>
        </nav>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)

function onDocClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (target && !target.closest('.menu-wrap')) {
    menuOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>
