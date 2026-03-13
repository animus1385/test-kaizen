<script setup lang="ts">
import './table-row.scss'
import { BaseCheckbox } from '@/shared/ui'
import { StatusBadge } from '@/entities/wagon/ui'
import { WAGON_COLUMNS, useWagonStore } from '@/entities/wagon'
import type { Wagon, WagonStatus } from '@/entities/wagon'
import { fmtCell } from '@/shared/lib'

defineProps<{
  wagon: Wagon
  selected: boolean
}>()

defineEmits<{ toggle: [id: number] }>()

const wagonStore = useWagonStore()
</script>

<template>
  <tr class="table-row" :class="{ 'table-row--selected': selected }">
    <td class="table-row__cell table-row__cell--center">
      <BaseCheckbox :model-value="selected" @update:model-value="$emit('toggle', wagon.id)" />
    </td>
    <td
      v-for="col in WAGON_COLUMNS"
      :key="col.key"
      class="table-row__cell"
      :class="[
        `table-row__cell--${col.align}`,
        col.key === 'number' && 'table-row__cell--mono',
      ]"
    >
      <StatusBadge v-if="col.type === 'badge'" :status="(wagon[col.key] as WagonStatus)" />
      <BaseCheckbox
        v-else-if="col.type === 'bool'"
        :model-value="!!wagon[col.key]"
        @update:model-value="wagonStore.toggleBool(wagon.id, col.key)"
      />
      <template v-else>{{ fmtCell(wagon[col.key], col.type) }}</template>
    </td>
  </tr>
</template>
