<script setup lang="ts">
import './base-drawer.scss'
import { BaseIcon } from '@/shared/ui'
import { watch } from 'vue'

interface Props {
  open: boolean
  title?: string
}

const props = withDefaults(defineProps<Props>(), { title: '' })
defineEmits<{ close: [] }>()

watch(() => props.open, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="base-drawer">
      <div v-if="open" class="base-drawer">
        <div class="base-drawer__overlay" @click="$emit('close')" />
        <aside class="base-drawer__panel">
          <header class="base-drawer__header">
            <h2 class="base-drawer__title">{{ title }}</h2>
            <div class="base-drawer__header-actions">
              <slot name="header-actions" />
              <button class="base-drawer__close" @click="$emit('close')">
                <BaseIcon name="close" size="md" />
              </button>
            </div>
          </header>
          <div class="base-drawer__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="base-drawer__footer">
            <slot name="footer" />
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
