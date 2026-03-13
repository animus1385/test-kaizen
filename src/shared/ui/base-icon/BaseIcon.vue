<script setup lang="ts">
import './base-icon.scss'
import { icons, type IconName } from '@/shared/assets/icons'

withDefaults(defineProps<{ name: IconName; size?: 'sm' | 'md' | 'lg' }>(), { size: 'md' })
</script>

<template>
  <span class="base-icon" :class="`base-icon--${size}`" v-html="icons[name]" />
</template>
