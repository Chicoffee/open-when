import { useState } from 'react'
import { Search } from 'lucide-react'
import LetterList from '../components/LetterList'
import { useDebounce } from '../hooks/useDebounce'
import { BROWSE_KEYWORDS } from '../lib/suggestions'

export default function Browse() {
  const [input, setInput] = useState('')
  const search = useDebounce(input.trim(), 400)

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-10">
      <div className="mx-auto max-w-xl">
        <label className="relative block">
          <span className="sr-only">Search letters</span>
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
          />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Open when you’re…"
            className="w-full rounded-lg border border-black py-3 pl-12 pr-4 text-lg outline-none focus:ring-2 focus:ring-black/30"
          />
        </label>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {BROWSE_KEYWORDS.map((word) => {
            const active = input.trim().toLowerCase() === word
            return (
              <button
                key={word}
                type="button"
                onClick={() => setInput(active ? '' : word)}
                className={`rounded-lg border border-black px-4 py-1.5 capitalize ${
                  active ? 'bg-black text-white' : 'hover:bg-neutral-100'
                }`}
              >
                {word}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10">
        <LetterList key={search} search={search} />
      </div>
    </section>
  )
}