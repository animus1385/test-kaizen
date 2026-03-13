<script setup lang="ts">
import './base-badge.scss'

interface Props {
  color?: 'green' | 'red' | 'gray'
}

withDefaults(defineProps<Props>(), { color: 'gray' })
</script>

<template>
  <span class="base-badge" :class="`base-badge--${color}`">
    <slot />
  </span>
</template>
