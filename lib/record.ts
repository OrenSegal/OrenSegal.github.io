import { useSyncExternalStore } from 'react'

// What the visitor did on each call: which choice, when, and whether it was the measured
// one. SHOWN means they opened it without registering a call, so it does not count for
// or against them.
export type Entry = { choice: number; at: string; hit: boolean }
export type Record_ = Record<string, Entry>
export const SHOWN = -1

// Kept outside React, so the mark in the bar reads the same record as the calls, and a
// visit to a project page does not wipe it. A reload does.
const none: Record_ = {}
let record = none
const listeners = new Set<() => void>()

export function setRecord(next: Record_) {
  record = next
  listeners.forEach((fn) => fn())
}

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

export const useRecord = () => useSyncExternalStore(subscribe, () => record, () => none)
