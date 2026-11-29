import { useCallback, useRef, useState } from 'react'
import { fetchLetters, PAGE_SIZE } from '../lib/letters'
import type { LetterPreview } from '../types'

export function useLetters(search: string) {
  const [letters, setLetters] = useState<LetterPreview[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const page = useRef(0)
  const busy = useRef(false)

  const loadMore = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    setLoading(true)
    setError(null)
    try {
      const data = await fetchLetters(page.current, search)
      setLetters((prev) => {
        const seen = new Set(prev.map((l) => l.id))
        return [...prev, ...data.filter((l) => !seen.has(l.id))]
      })
      page.current += 1
      setHasMore(data.length === PAGE_SIZE)
    } catch {
      setError('Could not load letters. Please try again.')
    } finally {
      busy.current = false
      setLoading(false)
    }
  }, [search])

  return { letters, loading, hasMore, error, loadMore }
}