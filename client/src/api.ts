import type { Routine } from './types'

const API_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/api/routines`

export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export async function fetchRoutines(): Promise<Routine[]> {
  const res = await fetch(`${API_URL}?date=${getToday()}`)
  return res.json()
}

export async function addRoutine(name: string) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
}

export async function deleteRoutine(id: number) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
}

export async function checkRoutine(id: number) {
  await fetch(`${API_URL}/${id}/checkins`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: getToday() }),
  })
}

export async function uncheckRoutine(id: number) {
  await fetch(`${API_URL}/${id}/checkins/${getToday()}`, { method: 'DELETE' })
}