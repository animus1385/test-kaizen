<script setup lang="ts">
import './wagon-toolbar.scss'
import { BaseButton, BaseDropdown, BaseTabs, BaseIcon } from '@/shared/ui'
import { useWagonStore, WAGON_TABS } from '@/entities/wagon'
import { useSelectionStore } from '@/features/wagon-selection'
import { pluralize } from '@/shared/lib'
import { computed } from 'vue'

const wagon = useWagonStore()
const selection = useSelectionStore()

const label = computed(() =>
  `${selection.count} ${pluralize(selection.count, 'вагон', 'вагона', 'вагонов')}`
)

const actions = [
  { key: 'view', label: 'Просмотр выбранных вагонов' },
]

function onAction(key: string) {
  if (key === 'view') selection.openDrawer()
}
</script>

<template>
  <div class="wagon-toolbar">
    <div class="wagon-toolbar__top">
      <h1 class="wagon-toolbar__title">Список вагонов</h1>
      <div class="wagon-toolbar__stats">
        <slot name="stats" />
      </div>
    </div>

    <div class="wagon-toolbar__row">
      <BaseTabs :tabs="WAGON_TABS" :active="wagon.tab" @update:active="wagon.setTab" />

      <div class="wagon-toolbar__actions">
        <span v-if="selection.hasAny" class="wagon-toolbar__selected">
          Выбрано: {{ label }}
        </span>

        <BaseButton v-if="selection.hasAny" variant="ghost" size="sm" @click="selection.clear()">
          Снять выделение
        </BaseButton>

        <BaseDropdown :items="actions" @select="onAction">
          <template #trigger="{ toggle }">
            <button class="wagon-toolbar__menu-btn" @click="toggle">
              <BaseIcon name="dots-vertical" size="lg" />
            </button>
          </template>
        </BaseDropdown>
      </div>
    </div>
  </div>
</template>
