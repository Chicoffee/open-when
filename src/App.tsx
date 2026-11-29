import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Hero from './pages/Hero'
import Browse from './pages/Browse'
import Write from './pages/Write'
import LetterPage from './pages/LetterPage'

const Soon = ({ name }: { name: string}) => (
  <div className='p-10 text-center'>{name} (coming next)</div>
)

export default function App(){
  return(
    <Routes>
      <Route element={<Layout/>}>
        <Route index element={<Hero/>} />
        <Route path='browse' element={<Browse/>} />
        <Route path='write' element={<Write/>} />
        <Route path="letter/:id" element={<LetterPage />} />
        <Route path='about' element={<Soon name='About'/>} />
        <Route path='support' element={<Soon name='Support'/>} />
        <Route path='*' element={<Soon name='Page not found'/>} />
      </Route>
    </Routes>
  )
}