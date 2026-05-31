<script setup lang="ts">
import { resourceSections, resourcesBySection } from '~/utils/resources';

definePageMeta({ layout: 'default' });

const linkFor = (key: string, singleton?: boolean) =>
  singleton ? '/manage/site-settings' : `/manage/${key}`;
</script>

<template>
  <div>
    <header class="page-header">
      <div class="header-left">
        <h1>♤ Dashboard</h1>
        <p class="subtitle">
          Manage every section of the LUK666 homepage — header, navigation, banners, big wins,
          popular games, and promotions.
        </p>
      </div>
      <NuxtLink to="/preview" class="btn-preview">
        👁️ Preview Homepage
      </NuxtLink>
    </header>

    <section v-for="section in resourceSections" :key="section" class="section">
      <h2>{{ section }}</h2>
      <div class="cards">
        <NuxtLink
          v-for="r in resourcesBySection(section)"
          :key="r.key"
          :to="linkFor(r.key, r.singleton)"
          class="card"
        >
          <h3>{{ r.label }}</h3>
          <p>{{ r.description || `Create, edit, and delete ${r.label.toLowerCase()}` }}</p>
          <span class="arrow">→</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.page-header h1 {
  margin: 0 0 0.5rem;
  font-size: 1.75rem;
}

.subtitle {
  color: var(--muted);
  margin: 0;
  max-width: 640px;
}

.btn-preview {
  background: var(--accent);
  color: white;
  padding: 0.6rem 1.25rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.btn-preview:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.35);
  text-decoration: none;
}

.btn-preview:active {
  transform: translateY(0);
}

.section {
  margin-bottom: 2rem;
}

.section h2 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
  margin: 0 0 0.75rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.25rem;
  color: inherit;
  text-decoration: none;
  position: relative;
  transition: border-color 0.15s, transform 0.15s;
}

.card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  text-decoration: none;
}

.card h3 {
  margin: 0 0 0.35rem;
  font-size: 1rem;
}

.card p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--muted);
  line-height: 1.4;
}

.arrow {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  color: var(--accent);
}
</style>
