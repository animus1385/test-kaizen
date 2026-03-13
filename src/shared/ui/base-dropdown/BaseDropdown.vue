<script setup lang="ts">
import './base-dropdown.scss'
import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'

interface DropdownItem {
  key: string
  label: string
  disabled?: boolean
}

defineProps<{ items: DropdownItem[] }>()
defineEmits<{ select: [key: string] }>()

const isOpen = ref(false)
const root = ref<HTMLElement | null>(null)

onClickOutside(root, () => { isOpen.value = false })

function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div ref="root" class="base-dropdown">
    <slot name="trigger" :toggle="toggle" :is-open="isOpen" />

    <Transition name="base-dropdown">
      <ul v-if="isOpen" class="base-dropdown__menu">
        <li v-for="item in items" :key="item.key">
          <button
            class="base-dropdown__item"
            :disabled="item.disabled"
            @click="$emit('select', item.key); isOpen = false"
          >
            {{ item.label }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>
