<script setup lang="ts">
import './stats-bar.scss'
import { useWagonStore } from '@/entities/wagon'
import { fmtNumber } from '@/shared/lib'

const wagon = useWagonStore()
</script>

<template>
  <div class="stats-bar">
    <div class="stats-bar__item">
      Всего вагонов: <strong class="stats-bar__value">{{ fmtNumber(wagon.stats.total) }}</strong>
    </div>
    <div class="stats-bar__item">
      Рабочий парк: <strong class="stats-bar__value">{{ fmtNumber(wagon.stats.working) }}</strong>
    </div>
    <div class="stats-bar__item">
      Нерабочий парк: <strong class="stats-bar__value">{{ fmtNumber(wagon.stats.notWorking) }}</strong>
    </div>
    <div class="stats-bar__item">
      Прочие: <strong class="stats-bar__value">{{ fmtNumber(wagon.stats.other) }}</strong>
    </div>
  </div>
</template>
