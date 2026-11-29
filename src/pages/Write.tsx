import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { createLetter } from '../lib/letters'

const TITLE_MAX = 80
const MESSAGE_MAX = 2000
const NAME_MAX = 30

const fieldClass =
  'w-full rounded-lg border border-black px-3 py-2 text-base outline-none focus:ring-2 focus:ring-black/30'

export default function Write() {
  const [senderName, setSenderName] = useState('')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [trap, setTrap] = useState('') //for bots
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (submitting) return

    if (title.trim().length < 3) {
      setError('Finish the “Open when…” line (at least 3 characters).')
      return
    }
    if (message.trim().length < 10) {
      setError('Your message needs at least 10 characters.')
      return
    }

    setError(null)

    if (trap) {
      setDone(true)
      return
    }

    setSubmitting(true)
    try {
      await createLetter({ title, message, sender_name: senderName })
      setDone(true)
    } catch {
      setError('Something went wrong. Please try again in a moment.')
    } finally {
      setSubmitting(false)
    }
  }

  function writeAnother() {
    setSenderName('')
    setTitle('')
    setMessage('')
    setTrap('')
    setError(null)
    setDone(false)
  }

  if (done) {
    return (
      <section className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <h1 className="font-heading text-2xl sm:text-3xl">your letter is out in the world</h1>
        <p className="mt-2 text-neutral-600">Thank you for leaving something kind for a stranger.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={writeAnother}
            className="rounded-lg bg-black px-4 py-2 text-white hover:bg-neutral-800"
          >
            Write another
          </button>
          <Link to="/browse" className="rounded-lg border border-black px-4 py-2 hover:bg-neutral-100">
            Read letters
          </Link>
        </div>
      </section>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-lg px-6 py-8">
      <label htmlFor="sender" className="mb-1 block text-base">
        Sender’s alias
      </label>
      <input
        id="sender"
        value={senderName}
        onChange={(e) => setSenderName(e.target.value)}
        maxLength={NAME_MAX}
        placeholder="Alias or name (optional)"
        className={fieldClass}
      />

      <label htmlFor="title" className="mb-1 mt-4 block text-base">
        Front of the card
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-black px-3 py-2 text-base focus-within:ring-2 focus-within:ring-black/30">
        <span className="whitespace-nowrap">Open when</span>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={TITLE_MAX}
          placeholder="you’re feeling overwhelmed"
          className="min-w-0 flex-1 bg-transparent outline-none"
        />
      </div>

      <label htmlFor="message" className="mb-1 mt-4 block text-base">
        Message
      </label>
      <textarea
        id="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={MESSAGE_MAX}
        rows={3}
        placeholder="Write your message…"
        className={`${fieldClass} min-h-24 resize-y`}
      />
      <p className="mt-1 text-right text-xs text-neutral-600">
        {message.length}/{MESSAGE_MAX}
      </p>

      {/* honeypot: hidden from people, bots tend to fill it in */}
      <input
        type="text"
        name="website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
      />

      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 w-full rounded-lg bg-black py-2 text-base text-white hover:bg-neutral-800 disabled:opacity-50"
      >
        {submitting ? 'Posting…' : 'Submit'}
      </button>
    </form>
  )
}