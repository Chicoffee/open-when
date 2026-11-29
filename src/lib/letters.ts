import { supabase } from './supabase'
import type { Letter, LetterPreview, NewLetter, ReportReason } from '../types'

export const PAGE_SIZE = 20

// Stop % and _ in the search box from acting as wildcards
const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`)

const SEEN_KEY = 'open-when:seen'
const SESSION_KEY = 'open-when:browse'
const MAX_SEEN = 300

function getSeen(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function markSeen(id: string) {
  const seen = getSeen().filter((x) => x !== id)
  seen.push(id)
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(seen.slice(-MAX_SEEN)))
  } catch {
    // storage unavailable
  }
}

function getBrowseSession(): { seed: string; seen: string[] } {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // fall through and make a new one
  }
  const session = { seed: crypto.randomUUID(), seen: getSeen() }
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // storage unavailable
  }
  return session
}

export async function fetchLetters(page: number, search = ''): Promise<LetterPreview[]> {
  const { seed, seen } = getBrowseSession()
  const { data, error } = await supabase.rpc('browse_letters', {
    p_seed: seed,
    p_search: escapeLike(search.trim()),
    p_seen: seen,
    p_limit: PAGE_SIZE,
    p_offset: page * PAGE_SIZE,
  })
  if (error) throw error
  return (data ?? []) as LetterPreview[]
}

export async function fetchLetter(id: string): Promise<Letter | null> {
  const { data, error } = await supabase
    .from('letters')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    if (error.code === '22P02') return null
    throw error
  }
  return data
}

// Submit page
export async function createLetter(letter: NewLetter): Promise<void> {
  const name = letter.sender_name?.trim()
  const { error } = await supabase.from('letters').insert({
    title: letter.title.trim(),
    message: letter.message.trim(),
    ...(name ? { sender_name: name } : {}),
  })
  if (error) throw error
}

const NEEDED_KEY = 'open-when:needed'

function readNeeded(): string[] {
  try {
    return JSON.parse(localStorage.getItem(NEEDED_KEY) ?? '[]')
  } catch {
    return []
  }
}

export const hasMarkedNeeded = (id: string) => readNeeded().includes(id)

export async function markNeeded(id: string): Promise<void> {
  if (hasMarkedNeeded(id)) return
  const { error } = await supabase.rpc('increment_needed', { letter: id })
  if (error) throw error
  try {
    localStorage.setItem(NEEDED_KEY, JSON.stringify([...readNeeded(), id]))
  } catch {
    // storage unavailable
  }
}

export async function reportLetter(
  letterId: string,
  reason: ReportReason,
  details?: string
): Promise<void> {
  const text = details?.trim()
  const { error } = await supabase.from('reports').insert({
    letter_id: letterId,
    reason,
    ...(text ? { details: text } : {}),
  })
  if (error) throw error
}