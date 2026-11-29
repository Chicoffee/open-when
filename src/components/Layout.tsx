import { Link, NavLink, Outlet } from 'react-router-dom'

const navClass = ({ isActive }: {isActive: boolean}) =>
    `text-base underline-offset-4 hover:text-black/50 sm:text-lg ${isActive ? 'underline' : ''}`

export default function Layout() {
    return(
        <div className='flex min-h-screen flex-col bg-white text-black'>
            <header className='border-b border-black'>
                <div className='mx-auto flex h-20 max-w-5xl items-center justify-between px-6'>
                    <Link to="/" className='font-heading text-2xl font-bold'>
                        Open When
                    </Link>

                    <nav className='flex gap-5 sm:gap-8'>
                        <NavLink to='write' className={navClass}>Write</NavLink>
                        <NavLink to="/about" className={navClass}>About</NavLink>
                        <NavLink to="/support" className={navClass}>Support</NavLink>
                    </nav>
                </div>
            </header>

            <main className='flex flex-1 flex-col'>
                <Outlet/>
            </main>

            <footer className='border-t border-black px-6 py-5 text-center'>
                <div className='flex justify-center gap-6 text-lg'>
                    <a href='#' target='_blank' rel='noreferrer' className='hover:text-black/50'>Tiktok</a>
                    <a href='#' target='_blank' rel='noreferrer' className='hover:text-black/50'>Thread</a>
                </div>

                <p className='mt-1 text-sm text-neutral-600'>&copy;OpenWhen. All Rights Reserved.</p>
            </footer>
        </div>
    )
}