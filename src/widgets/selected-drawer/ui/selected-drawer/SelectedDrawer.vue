<script setup lang="ts">
import './selected-drawer.scss'
import { BaseDrawer, BaseInput, BaseButton } from '@/shared/ui'
import { useSelectionStore } from '@/features/wagon-selection'
import { useWagonStore } from '@/entities/wagon'
import { computed } from 'vue'

const selection = useSelectionStore()
const wagon = useWagonStore()

const filtered = computed(() => selection.getFiltered(wagon.items))
</script>

<template>
  <BaseDrawer
    :open="selection.drawerOpen"
    title="Выбранные строки"
    @close="selection.closeDrawer()"
  >
    <div class="selected-drawer">
      <BaseInput
        :model-value="selection.search"
        placeholder="Поиск по выбранным строкам таблицы"
        @update:model-value="selection.setSearch"
      />

      <div v-if="!selection.hasAny" class="selected-drawer__empty">
        Нет выбранных строк. Выберите строки в таблице.
      </div>

      <div v-else-if="filtered.length === 0" class="selected-drawer__empty">
        По запросу ничего не найдено.
      </div>

      <ul v-else class="selected-drawer__list">
        <li v-for="w in filtered" :key="w.id" class="selected-drawer__item">
          {{ w.id }} – {{ w.number }}
        </li>
      </ul>
    </div>

    <template #footer>
      <BaseButton variant="primary" @click="selection.closeDrawer()">
        Закрыть
      </BaseButton>
    </template>
  </BaseDrawer>
</template>
