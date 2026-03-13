<script setup lang="ts">
import { BaseBadge } from '@/shared/ui'
import type { WagonStatus } from '@/entities/wagon/model/types'

defineProps<{ status: WagonStatus }>()

function color(s: WagonStatus): 'green' | 'red' {
  return s === 'Рабочий' ? 'green' : 'red'
}
</script>

<template>
  <BaseBadge :color="color(status)">{{ status }}</BaseBadge>
</template>
