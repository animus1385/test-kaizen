<script setup lang="ts">
import './base-pagination.scss'
import { BaseIcon } from '@/shared/ui'
import { computed } from 'vue'

interface Props {
  page: number
  total: number
}

const props = defineProps<Props>()
const emit = defineEmits<{ 'update:page': [p: number] }>()

const pages = computed(() => {
  const t = props.total
  const c = props.page

  const range = (s: number, e: number) =>
    Array.from({ length: e - s + 1 }, (_, i) => s + i)

  if (t <= 7) return range(1, t)

  const left = Math.max(c - 1, 2)
  const right = Math.min(c + 1, t - 1)
  const showL = left > 2
  const showR = right < t - 1

  if (!showL && showR) return [...range(1, 5), '...', t]
  if (showL && !showR) return [1, '...', ...range(t - 4, t)]
  if (showL && showR) return [1, '...', ...range(left, right), '...', t]
  return range(1, t)
})

function go(p: number) {
  if (p >= 1 && p <= props.total && p !== props.page) emit('update:page', p)
}
</script>

<template>
  <nav class="base-pagination">
    <button class="base-pagination__arrow" :disabled="page === 1" @click="go(page - 1)">
      <BaseIcon name="chevron-left" size="md" />
    </button>

    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '...'" class="base-pagination__dots">…</span>
      <button
        v-else
        class="base-pagination__page"
        :class="{ 'base-pagination__page--active': p === page }"
        @click="go(p as number)"
      >
        {{ p }}
      </button>
    </template>

    <button class="base-pagination__arrow" :disabled="page === total" @click="go(page + 1)">
      <BaseIcon name="chevron-right" size="md" />
    </button>
  </nav>
</template>
