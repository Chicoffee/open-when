import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import type { LetterPreview } from '../types'

interface Props {
  letter: LetterPreview
  seen: boolean
}

export default function LetterCard({ letter, seen }: Props) {
  return (
    <Link
      to={`/letter/${letter.id}`}
      className={`font-heading relative flex min-h-40 items-center justify-center wrap-break-word border p-6 text-center text-xl transition hover:bg-neutral-100 sm:min-h-48 ${
        seen ? 'border-neutral-400 text-neutral-500' : 'border-black'
      }`}
    >
      {seen && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 text-xs">
          <Check size={14} />
          Read
        </span>
      )}
      Open when {letter.title}
    </Link>
  )
}