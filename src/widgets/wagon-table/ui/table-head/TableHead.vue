<script setup lang="ts">
import type { SortState, Wagon, WagonColumn } from '@/entities/wagon'
import { BaseCheckbox, BaseIcon } from '@/shared/ui'
import './table-head.scss'

defineProps<{
	columns: WagonColumn[]
	allChecked: boolean
	indeterminate: boolean
	sort: SortState
}>()

defineEmits<{
	toggleAll: []
	sort: [col: keyof Wagon]
}>()
</script>

<template>
	<thead class="table-head">
		<tr>
			<th class="table-head__cell table-head__cell--center" style="width: 44px">
				<BaseCheckbox
					:model-value="allChecked"
					:indeterminate="indeterminate"
					@update:model-value="$emit('toggleAll')" />
			</th>
			<th
				v-for="col in columns"
				:key="col.key"
				class="table-head__cell"
				:class="[`table-head__cell--${col.align}`, col.sortable && 'table-head__cell--sortable']"
				:style="{ minWidth: col.width }"
				@click="col.sortable && $emit('sort', col.key)">
				<span class="table-head__label">
					{{ col.label }}
					<BaseIcon
						v-if="col.sortable && sort.col === col.key"
						name="chevron-down"
						size="sm"
						class="table-head__sort-icon"
						:class="{ 'table-head__sort-icon--desc': sort.dir === 'desc' }" />
				</span>
			</th>
		</tr>
	</thead>
</template>
