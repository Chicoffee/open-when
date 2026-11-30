import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLetters } from '../hooks/useLetters'
import { getSeen } from '../lib/letters'
import LetterCard from './LetterCard'

export default function LetterList({ search }: { search: string }) {
  const { letters, loading, hasMore, error, loadMore } = useLetters(search)
  const seen = useMemo(() => new Set(getSeen()), [])
  const sentinel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sentinel.current
    if (!el || !hasMore || error) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore()
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, error, loading, loadMore])

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {letters.map((letter) => (
          <LetterCard key={letter.id} letter={letter} seen={seen.has(letter.id)} />
        ))}
      </div>

      {!loading && !error && !hasMore && letters.length === 0 && (
        <p className="mt-10 text-center text-neutral-600">
          No letters found{search ? ` for “${search}”` : ''}. Try another word, or{' '}
          <Link to="/write" className="underline">
            write one
          </Link>
          .
        </p>
      )}

      {loading && <p className="mt-8 text-center text-neutral-600">Loading…</p>}

      {error && (
        <div className="mt-8 text-center">
          <p>{error}</p>
          <button
            onClick={loadMore}
            className="mt-3 rounded-lg border border-black px-4 py-2 hover:bg-neutral-100"
          >
            Try again
          </button>
        </div>
      )}

      {hasMore && <div ref={sentinel} className="h-10" />}
    </>
  )
}