<script setup lang="ts">
import './base-checkbox.scss'
import { BaseIcon } from '@/shared/ui'

interface Props {
  modelValue: boolean
  indeterminate?: boolean
  disabled?: boolean
}

defineProps<Props>()
defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <label class="base-checkbox" :class="{ 'base-checkbox--disabled': disabled }">
    <input
      type="checkbox"
      class="base-checkbox__input"
      :checked="modelValue"
      :indeterminate="indeterminate"
      :disabled="disabled"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <span class="base-checkbox__box" :class="{ 'base-checkbox__box--active': modelValue || indeterminate }">
      <BaseIcon v-show="modelValue && !indeterminate" name="check" size="sm" class="base-checkbox__icon" />
      <BaseIcon v-show="indeterminate" name="indeterminate" size="sm" class="base-checkbox__icon" />
    </span>
  </label>
</template>
