import { supabase } from './supabase'
import type { Letter, LetterPreview, NewLetter, ReportReason } from '../types'

export const PAGE_SIZE = 10

// Stop % and _ in the search box from acting as wildcards
const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`)

export async function fetchLetters(page: number, search = ''): Promise<LetterPreview[]> {
  const from = page * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabase
    .from('letters')
    .select('id, title')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(from, to)

  const term = search.trim()
  if (term) query = query.ilike('title', `%${escapeLike(term)}%`)

  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function fetchLetter(id: string): Promise<Letter | null> {
  const { data, error } = await supabase
    .from('letters')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    if (error.code === '22P02') return null // "not found"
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
    ...(name ? { sender_name: name } : {}), // blank = "Anonymous"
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
    /* storage unavailable*/
  }
}

// Report button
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