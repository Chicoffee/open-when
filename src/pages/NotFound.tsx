import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="font-heading text-3xl">this page isn’t here</h1>
      <p className="mt-2 text-neutral-600">The link may be wrong, or the page may have moved.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg border border-black px-4 py-2 hover:bg-neutral-100"
      >
        Go home
      </Link>
    </section>
  )
}