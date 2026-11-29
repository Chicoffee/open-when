import { useEffect, useState } from 'react'
import { reportLetter } from '../lib/letters'
import type { ReportReason } from '../types'

const REASONS: { value: ReportReason; label: string }[] = [
  { value: 'inappropriate', label: 'Inappropriate or hurtful' },
  { value: 'self_harm', label: 'Mentions self-harm or crisis' },
  { value: 'personal_info', label: 'Shares personal information' },
  { value: 'spam', label: 'Spam or advertising' },
  { value: 'other', label: 'Something else' },
]

interface Props {
  letterId: string
  onClose: () => void
  onDone: () => void
}

export default function ReportModal({ letterId, onClose, onDone }: Props) {
  const [reason, setReason] = useState<ReportReason | null>(null)
  const [details, setDetails] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Escape closes the modal, and the page behind it doesn't scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [submitting, onClose])

  async function handleSend() {
    if (!reason || submitting) return
    setSubmitting(true)
    setError(null)
    try {
      await reportLetter(letterId, reason, details)
      onDone()
    } catch {
      setError('Could not send your report. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={() => !submitting && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Report this letter"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg bg-white p-6"
      >
        <h2 className="font-heading text-xl">Report this letter</h2>
        <p className="mt-1 text-sm text-neutral-600">What’s wrong with it?</p>

        <div className="mt-4 space-y-2">
          {REASONS.map((r) => (
            <label key={r.value} className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="reason"
                value={r.value}
                checked={reason === r.value}
                onChange={() => setReason(r.value)}
                className="h-4 w-4 accent-black"
              />
              {r.label}
            </label>
          ))}
        </div>

        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          maxLength={300}
          rows={3}
          placeholder="Anything else we should know? (optional)"
          className="mt-4 w-full resize-none rounded-lg border border-black px-3 py-2 text-base outline-none focus:ring-2 focus:ring-black/30"
        />

        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg border border-black px-4 py-2 hover:bg-neutral-100 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSend}
            disabled={!reason || submitting}
            className="rounded-lg bg-black px-4 py-2 text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {submitting ? 'Sending…' : 'Send report'}
          </button>
        </div>
      </div>
    </div>
  )
}