import { Link } from 'react-router-dom'
import type { LetterPreview } from '../types'

export default function LetterCard({ letter }: { letter: LetterPreview}) {
    return(
        <Link
            to={`/letter/${letter.id}`}
            className='font-heading flex min-h-40 items-center justify-center wrap-break-word border border-black p-6 text-center text-xl transition-shadow shadow-lg hover:shadow-2xl duration-300 sm:min-h-48'
        >
            Open when {letter.title}
        </Link>
    )
}