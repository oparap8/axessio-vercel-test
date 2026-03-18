import { getDoc, getDocList, createDoc, updateDoc, deleteDoc } from '../lib/frappe-crud'
import type { FrappeDoc, GetDocListArgs } from '../lib/frappe-crud'

export interface ViewingSlot {
  user: string
  starts_on: string        // ISO datetime string
  duration: number
  property: string
  max_participants: number
  interval: number
  // column_break_mbhm is a layout field — no data
}

export type ViewingSlotDoc = FrappeDoc<ViewingSlot>

export const getViewingSlot = (name: string) =>
  getDoc<ViewingSlot>('Viewing Slot', name)

export const getViewingSlots = (args?: GetDocListArgs<ViewingSlotDoc>) =>
  getDocList<ViewingSlotDoc>('Viewing Slot', args)

export const createViewingSlot = (data: ViewingSlot) =>
  createDoc<ViewingSlot>('Viewing Slot', data)

export const updateViewingSlot = (name: string, data: Partial<ViewingSlot>) =>
  updateDoc<ViewingSlot>('Viewing Slot', name, data)

export const deleteViewingSlot = (name: string) =>
  deleteDoc('Viewing Slot', name)
