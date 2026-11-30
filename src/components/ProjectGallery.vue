<script setup lang="ts">
import { ref } from 'vue'
import { ExternalLink, Plus, Copy } from 'lucide-vue-next'
import type { Publication } from '../types/portfolio'
import ProjectLightbox from './ProjectLightbox.vue'
defineProps<{ publications: Publication[]; label: string; priority?: boolean }>()
const active = ref<number | null>(null)
</script>
<template>
  <div class="gallery" :aria-label="`Publicações de ${label}`">
    <article v-for="(item, index) in publications" :key="item.id" class="project-item">
      <button v-if="item.images.length" class="project-image" :aria-label="`Ampliar publicação ${item.id}`" @click="active = index">
        <img :src="item.images[0]!.src" :alt="item.images[0]!.alt" :loading="priority && index < 2 ? 'eager' : 'lazy'" :fetchpriority="priority && index === 0 ? 'high' : 'auto'" decoding="async" />
        <span class="expand-hint"><Plus :size="16" /> Ampliar</span>
        <span v-if="item.images.length > 1" class="image-count"><Copy :size="13" /> {{ item.images.length }}</span>
      </button>
      <a v-else class="project-image fallback" :href="item.url" target="_blank" rel="noopener noreferrer" :aria-label="`Ver ${item.id} no ${item.platform} (abre em nova aba)`">
        <span class="fallback-top">{{ item.id }} <ExternalLink :size="15" /></span><span class="fallback-center">{{ item.platform }}<small>Ver publicação original</small></span><span class="fallback-bottom">{{ item.client }} <span>↗</span></span>
      </a>
      <div class="project-caption"><span>{{ item.id }} <span class="caption-divider">/</span> {{ item.platform }}</span><a :href="item.url" target="_blank" rel="noopener noreferrer" :aria-label="`Ver publicação original ${item.id} (abre em nova aba)`"><ExternalLink :size="15" /></a></div>
    </article>
    <Transition name="lightbox-fade"><ProjectLightbox v-if="active !== null" :publications="publications" :index="active" @close="active = null" @change="active = $event" /></Transition>
  </div>
</template>
