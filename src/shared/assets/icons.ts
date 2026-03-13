import iconCheck from './icons/icon-check.svg?raw'
import iconIndeterminate from './icons/icon-indeterminate.svg?raw'
import iconChevronDown from './icons/icon-chevron-down.svg?raw'
import iconChevronLeft from './icons/icon-chevron-left.svg?raw'
import iconChevronRight from './icons/icon-chevron-right.svg?raw'
import iconClose from './icons/icon-close.svg?raw'
import iconDotsVertical from './icons/icon-dots-vertical.svg?raw'

export const icons = {
  check: iconCheck,
  indeterminate: iconIndeterminate,
  'chevron-down': iconChevronDown,
  'chevron-left': iconChevronLeft,
  'chevron-right': iconChevronRight,
  close: iconClose,
  'dots-vertical': iconDotsVertical,
} as const

export type IconName = keyof typeof icons
