import { defineStore } from 'pinia'
import type { Wagon } from '@/entities/wagon/model/types'

export const useSelectionStore = defineStore('selection', {
  state: () => ({
    ids: new Set<number>(),
    drawerOpen: false,
    search: '',
  }),

  getters: {
    count: (state) => state.ids.size,
    hasAny: (state) => state.ids.size > 0,
    searchTrimmed: (state) => state.search.trim().toLowerCase(),

    is: (state) => (id: number): boolean => state.ids.has(id),

    allChecked: (state) => (pageIds: number[]): boolean =>
      pageIds.length > 0 && pageIds.every(id => state.ids.has(id)),

    someChecked(): (pageIds: number[]) => boolean {
      return (pageIds: number[]) =>
        !this.allChecked(pageIds) && pageIds.some(id => this.ids.has(id))
    },

    getSelected: (state) => (wagons: Wagon[]): Wagon[] =>
      wagons.filter(w => state.ids.has(w.id)),

    getFiltered(): (wagons: Wagon[]) => Wagon[] {
      return (wagons: Wagon[]) => {
        const sel = this.getSelected(wagons)
        if (!this.searchTrimmed) return sel
        return sel.filter(w =>
          w.number.includes(this.searchTrimmed) ||
          String(w.id).includes(this.searchTrimmed)
        )
      }
    },
  },

  actions: {
    toggle(id: number) {
      const next = new Set(this.ids)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      this.ids = next
    },

    togglePage(pageIds: number[]) {
      const allSelected = pageIds.every(id => this.ids.has(id))
      if (allSelected) {
        const next = new Set(this.ids)
        pageIds.forEach(id => next.delete(id))
        this.ids = next
      } else {
        this.ids = new Set([...this.ids, ...pageIds])
      }
    },

    clear() {
      this.ids = new Set()
    },

    openDrawer() {
      this.drawerOpen = true
    },

    closeDrawer() {
      this.drawerOpen = false
      this.search = ''
    },

    setSearch(val: string) {
      this.search = val
    },
  },
})
