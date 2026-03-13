<script setup lang="ts">
import './wagon-table.scss'
import { BasePagination } from '@/shared/ui'
import { WAGON_COLUMNS, useWagonStore } from '@/entities/wagon'
import { useSelectionStore } from '@/features/wagon-selection'
import TableHead from '../table-head/TableHead.vue'
import TableRow from '../table-row/TableRow.vue'

const wagon = useWagonStore()
const selection = useSelectionStore()
</script>

<template>
  <div class="wagon-table">
    <div class="wagon-table__scroll">
      <table class="wagon-table__table">
        <TableHead
          :columns="WAGON_COLUMNS"
          :all-checked="selection.allChecked(wagon.pageIds)"
          :indeterminate="selection.someChecked(wagon.pageIds)"
          :sort="wagon.sort"
          @toggle-all="selection.togglePage(wagon.pageIds)"
          @sort="wagon.setSort"
        />
        <tbody>
          <TableRow
            v-for="w in wagon.paged"
            :key="w.id"
            :wagon="w"
            :selected="selection.is(w.id)"
            @toggle="selection.toggle"
          />
        </tbody>
      </table>
    </div>

    <div class="wagon-table__footer">
      <span class="wagon-table__range">
        {{ wagon.rangeStart }}–{{ wagon.rangeEnd }} из {{ wagon.sorted.length }}
      </span>
      <BasePagination
        v-if="wagon.totalPages > 1"
        :page="wagon.page"
        :total="wagon.totalPages"
        @update:page="wagon.setPage"
      />
    </div>
  </div>
</template>
