import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Flag, Heart } from 'lucide-react'
import LetterContent from '../components/LetterContent'
import ReportModal from '../components/ReportModal'
import { fetchLetter, hasMarkedNeeded, markNeeded, markSeen } from '../lib/letters'
import type { Letter } from '../types'

type Status = 'loading' | 'ready' | 'missing' | 'error'

export default function LetterPage() {
  const { id } = useParams()
  return id ? <LetterView key={id} id={id} /> : null
}

function LetterView({ id }: { id: string }) {
  const [letter, setLetter] = useState<Letter | null>(null)
  const [status, setStatus] = useState<Status>('loading')
  const [attempt, setAttempt] = useState(0)
  const [needed, setNeeded] = useState(false)
  const [showReport, setShowReport] = useState(false)
  const [reported, setReported] = useState(false)

  useEffect(() => {
    let ignore = false
    fetchLetter(id)
      .then((data) => {
        if (ignore) return
        if (!data) {
          setStatus('missing')
          return
        }
        setLetter(data)
        markSeen(data.id)
        setNeeded(hasMarkedNeeded(data.id))
        setStatus('ready')
      })
      .catch(() => {
        if (!ignore) setStatus('error')
      })
    return () => {
      ignore = true
    }
  }, [id, attempt])

  async function handleNeeded() {
    if (!letter || needed) return
    // update the screen right away, undo if it fails
    setNeeded(true)
    setLetter((prev) => (prev ? { ...prev, needed_count: prev.needed_count + 1 } : prev))
    try {
      await markNeeded(letter.id)
    } catch {
      setNeeded(false)
      setLetter((prev) => (prev ? { ...prev, needed_count: prev.needed_count - 1 } : prev))
    }
  }

  const back = (
    <Link to="/browse" className="inline-flex items-center gap-2 text-neutral-600 hover:text-black">
      <ArrowLeft size={18} />
      Go back browsing
    </Link>
  )

  if (status === 'loading') {
    return <p className="p-10 text-center text-neutral-600">Loading…</p>
  }

  if (status === 'error') {
    return (
      <div className="mx-auto w-full max-w-3xl px-6 py-8 text-center">
        <p>Could not load this letter.</p>
        <button
          onClick={() => {
            setStatus('loading')
            setAttempt((a) => a + 1)
          }}
          className="mt-3 rounded-lg border border-black px-4 py-2 hover:bg-neutral-100"
        >
          Try again
        </button>
      </div>
    )
  }

  if (status === 'missing' || !letter) {
    return (
      <div className="mx-auto w-full max-w-3xl px-6 py-8">
        {back}
        <p className="mt-16 text-center font-heading text-2xl">this letter isn’t available</p>
        <p className="mt-2 text-center text-neutral-600">It may have been removed.</p>
      </div>
    )
  }

  const count = letter.needed_count

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-8">
      {back}

      <div className="mt-10">
        <LetterContent
          title={letter.title}
          message={letter.message}
          senderName={letter.sender_name}
          createdAt={letter.created_at}
        />

        <p className="font-heading mt-2 text-center text-sm text-neutral-600">
          {count === 0
            ? 'Be the first to say you needed this.'
            : `${count} ${count === 1 ? 'person' : 'people'} needed to hear this letter.`}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleNeeded}
            disabled={needed}
            className={`inline-flex items-center gap-2 rounded-lg border border-black px-4 py-2 ${
              needed ? 'bg-black text-white' : 'hover:bg-neutral-100'
            }`}
          >
            <Heart size={18} fill={needed ? 'currentColor' : 'none'} />
            {needed ? 'Glad it helped' : 'I needed this!'}
          </button>

          <button
            type="button"
            onClick={() => setShowReport(true)}
            disabled={reported}
            className="inline-flex items-center gap-2 rounded-lg border border-black px-4 py-2 hover:bg-neutral-100 disabled:opacity-60"
          >
            <Flag size={18} />
            {reported ? 'Reported' : 'Report'}
          </button>
        </div>

        {reported && (
          <p className="mt-3 text-center text-sm text-neutral-600">
            Thanks for letting us know. We’ll take a look.
          </p>
        )}
      </div>

      {showReport && (
        <ReportModal
          letterId={letter.id}
          onClose={() => setShowReport(false)}
          onDone={() => {
            setShowReport(false)
            setReported(true)
          }}
        />
      )}
    </section>
  )
}