<script setup lang="ts">
import './wagon-list-page.scss'
import { onMounted } from 'vue'
import { useWagonStore } from '@/entities/wagon'
import { StatsBar } from '@/widgets/stats-bar'
import { WagonToolbar } from '@/widgets/wagon-toolbar'
import { WagonTable } from '@/widgets/wagon-table'
import { SelectedDrawer } from '@/widgets/selected-drawer'

const wagon = useWagonStore()

onMounted(() => {
  wagon.load()
})
</script>

<template>
  <div class="wagon-list-page">
    <WagonToolbar>
      <template #stats>
        <StatsBar />
      </template>
    </WagonToolbar>
    <WagonTable />
    <SelectedDrawer />
  </div>
</template>
