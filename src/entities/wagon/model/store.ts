import { defineStore } from 'pinia'
import type { Wagon, WagonStats, SortState, WagonTab } from './types'
import { generateWagons } from '@/shared/api'

export const useWagonStore = defineStore('wagon', {
  state: () => ({
    items: [] as Wagon[],
    sort: { col: null, dir: 'asc' } as SortState,
    page: 1,
    pageSize: 20,
    tab: 'all' as WagonTab,
  }),

  getters: {
    sorted(): Wagon[] {
      if (!this.sort.col) return this.items

      const c = this.sort.col
      const d = this.sort.dir === 'asc' ? 1 : -1

      return [...this.items].sort((a, b) => {
        const va = a[c]
        const vb = b[c]
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * d
        return String(va).localeCompare(String(vb), 'ru') * d
      })
    },

    totalPages(): number {
      return Math.ceil(this.sorted.length / this.pageSize)
    },

    paged(): Wagon[] {
      const s = (this.page - 1) * this.pageSize
      return this.sorted.slice(s, s + this.pageSize)
    },

    pageIds(): number[] {
      return this.paged.map(w => w.id)
    },

    stats(): WagonStats {
      return {
        total: this.items.length,
        working: this.items.filter(w => w.status === 'Рабочий').length,
        notWorking: this.items.filter(w => w.status === 'Ремонт').length,
        other: 0,
      }
    },

    rangeStart(): number {
      return (this.page - 1) * this.pageSize + 1
    },

    rangeEnd(): number {
      return Math.min(this.page * this.pageSize, this.sorted.length)
    },
  },

  actions: {
    load() {
      this.items = generateWagons(150)
      this.page = 1
    },

    setSort(col: keyof Wagon) {
      if (this.sort.col === col) {
        this.sort = { col, dir: this.sort.dir === 'asc' ? 'desc' : 'asc' }
      } else {
        this.sort = { col, dir: 'asc' }
      }
      this.page = 1
    },

    setPage(p: number) {
      this.page = p
    },

    setTab(t: WagonTab) {
      this.tab = t
    },

    toggleBool(id: number, col: keyof Wagon) {
      const item = this.items.find(w => w.id === id)
      if (!item) return
      item[col] = item[col] ? '' : 'Да'
    },
  },
})
