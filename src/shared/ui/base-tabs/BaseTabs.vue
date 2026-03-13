<script setup lang="ts">
import './base-tabs.scss'

interface Tab {
  key: string
  label: string
}

defineProps<{
  tabs: Tab[]
  active: string
}>()

defineEmits<{ 'update:active': [key: string] }>()
</script>

<template>
  <div class="base-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="base-tabs__item"
      :class="{ 'base-tabs__item--active': tab.key === active }"
      @click="$emit('update:active', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
