<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-vue-next'
import type { Publication } from '../types/portfolio'
const props = defineProps<{ publications: Publication[]; index: number }>()
const emit = defineEmits<{ close: []; change: [index: number] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const slide = ref(0)
const current = computed(() => props.publications[props.index]!)
let previousFocus: HTMLElement | null = null
let previousOverflow = ''
let touchX = 0
function close() { emit('close') }
function movePublication(direction: number) {
  emit('change', (props.index + direction + props.publications.length) % props.publications.length)
}
function moveSlide(direction: number) {
  slide.value = (slide.value + direction + current.value.images.length) % current.value.images.length
}
function navigate(direction: number) {
  if (current.value.images.length > 1) moveSlide(direction)
  else movePublication(direction)
}
function handleKey(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(-1) }
  if (event.key === 'ArrowRight') { event.preventDefault(); navigate(1) }
}
function touchEnd(event: TouchEvent) {
  const delta = event.changedTouches[0]!.clientX - touchX
  if (Math.abs(delta) > 50) navigate(delta < 0 ? 1 : -1)
}
watch(() => props.index, () => { slide.value = 0 })
onMounted(async () => {
  previousFocus = document.activeElement as HTMLElement
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  await nextTick()
  dialog.value?.showModal()
})
onBeforeUnmount(() => { document.body.style.overflow = previousOverflow; previousFocus?.focus() })
</script>
<template>
  <dialog ref="dialog" class="lightbox" aria-labelledby="lightbox-title" @cancel.prevent="close" @click.self="close" @keydown="handleKey">
    <div class="lightbox-shell">
      <div class="lightbox-top"><div><span class="lightbox-kicker">{{ current.client }} / {{ current.platform }}</span><h2 id="lightbox-title">{{ current.id }}</h2></div><button class="icon-button light-icon" aria-label="Fechar visualização" autofocus @click="close"><X :size="23" /></button></div>
      <div class="lightbox-stage" @touchstart="touchX = $event.touches[0]!.clientX" @touchend="touchEnd">
        <img v-if="current.images.length" :key="current.images[slide]!.src" :src="current.images[slide]!.src" :alt="current.images[slide]!.alt" decoding="async" />
        <div v-else class="lightbox-empty"><span>{{ current.platform }}</span><p>Imagem disponível na publicação original.</p></div>
        <template v-if="current.images.length > 1"><button class="slide-control slide-prev" aria-label="Slide anterior" @click="moveSlide(-1)"><ChevronLeft /></button><button class="slide-control slide-next" aria-label="Próximo slide" @click="moveSlide(1)"><ChevronRight /></button><span class="slide-count">{{ slide + 1 }} / {{ current.images.length }}</span></template>
      </div>
      <div class="lightbox-bottom"><a :href="current.url" target="_blank" rel="noopener noreferrer">Ver publicação original <ExternalLink :size="14" /></a><div class="publication-nav"><button aria-label="Publicação anterior" @click="movePublication(-1)"><ArrowLeft :size="19" /></button><span>{{ String(index + 1).padStart(2, '0') }} / {{ String(publications.length).padStart(2, '0') }}</span><button aria-label="Próxima publicação" @click="movePublication(1)"><ArrowRight :size="19" /></button></div></div>
    </div>
  </dialog>
</template>
