import { Link } from 'react-router-dom'
import { SquareText, Search } from 'lucide-react'

export default function Hero() {
    return(
        <section className='flex flex-1 flex-col items-center justify-center px-6 py-16 text-center'>
            <h1 className='font-heading text-3xl leading-tight sm:text-5xl'>
                open when the world
                <br />
                feels a little too much
            </h1>

            <p className='font-heading mt-3 text-lg text-black/50 sm:text-2xl'>
                Find a message that feels like a warm hug.
            </p>

            <div className='mt-10 flex flex-wrap justify-center gap-8'>
                <Link to='/write' className='inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-base text-white hover:bg-black/90'>
                    <SquareText size={20}/>
                    Leave a letter
                </Link>
                
                <Link to='/browse' className='inline-flex items-center gap-2 rounded-lg border border-black px-4 py-2 text-base hover:border-black/50 hover:text-black/50'>
                    <Search size={20}/>
                    Read letters
                </Link>
            </div>
        </section>
    )
}
