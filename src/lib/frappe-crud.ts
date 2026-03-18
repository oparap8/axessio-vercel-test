/**
 * frappe-crud.ts
 *
 * Thin wrappers around frappe-js-sdk. Import what you need:
 *
 *   import { getDoc, createDoc, login } from '@/lib/frappe-crud'
 *
 * SDK types are re-exported so callers don't need to import from frappe-js-sdk directly.
 */

import type { Filter, GetDocListArgs, GetLastDocArgs } from 'frappe-js-sdk/lib/db/types'
import frappe from './frappe'

// Re-export SDK types for callers
export type { FrappeDoc, Filter, GetDocListArgs, GetLastDocArgs } from 'frappe-js-sdk/lib/db/types'

// ── Auth ─────────────────────────────────────────────────────────────────────

export const login = (username: string, password: string) =>
  frappe.auth().loginWithUsernamePassword({ username, password })

export const logout = () =>
  frappe.auth().logout()

export const getLoggedInUser = () =>
  frappe.auth().getLoggedInUser()

// ── DB — Documents ────────────────────────────────────────────────────────────

export const getDoc = <T = Record<string, unknown>>(doctype: string, name: string) =>
  frappe.db().getDoc<T>(doctype, name)

export const getDocList = <T = Record<string, unknown>>(
  doctype: string,
  args?: GetDocListArgs<T>,
) => frappe.db().getDocList<T>(doctype, args)

export const getLastDoc = <T = Record<string, unknown>>(
  doctype: string,
  args?: GetLastDocArgs<T>,
) => frappe.db().getLastDoc<T>(doctype, args)

export const createDoc = <T = Record<string, unknown>>(doctype: string, data: T) =>
  frappe.db().createDoc<T>(doctype, data)

export const updateDoc = <T = Record<string, unknown>>(
  doctype: string,
  name: string,
  data: Partial<T>,
) => frappe.db().updateDoc<T>(doctype, name, data)

export const deleteDoc = (doctype: string, name: string) =>
  frappe.db().deleteDoc(doctype, name)

export const renameDoc = (doctype: string, oldName: string, newName: string, merge = false) =>
  frappe.db().renameDoc(doctype, oldName, newName, merge)

// ── DB — Field values ─────────────────────────────────────────────────────────

export const getCount = <T = Record<string, unknown>>(
  doctype: string,
  filters?: Filter<T>[],
) => frappe.db().getCount<T>(doctype, filters)

export const getValue = <T = Record<string, unknown>>(
  doctype: string,
  fieldname: string | string[],
  filters?: Filter<T>[],
) => frappe.db().getValue<T>(doctype, fieldname, filters)

export const setValue = <T = Record<string, unknown>>(
  doctype: string,
  name: string,
  fieldname: string | object,
  value?: unknown,
) => frappe.db().setValue<T>(doctype, name, fieldname, value)

export const getSingleValue = <T = unknown>(doctype: string, field: string) =>
  frappe.db().getSingleValue<T>(doctype, field)

// ── DB — Workflow ─────────────────────────────────────────────────────────────

export const submitDoc = <T = Record<string, unknown>>(doc: object) =>
  frappe.db().submit<T>(doc)

export const cancelDoc = <T = Record<string, unknown>>(doctype: string, name: string) =>
  frappe.db().cancel<T>(doctype, name)

// ── Call ──────────────────────────────────────────────────────────────────────

export const callGet = <T = unknown>(method: string, params?: Record<string, unknown>) =>
  frappe.call().get<T>(method, params)

export const callPost = <T = unknown>(method: string, params?: Record<string, unknown>) =>
  frappe.call().post<T>(method, params)

export const callPut = <T = unknown>(method: string, params?: Record<string, unknown>) =>
  frappe.call().put<T>(method, params)

export const callDelete = <T = unknown>(method: string, params?: Record<string, unknown>) =>
  frappe.call().delete<T>(method, params)
