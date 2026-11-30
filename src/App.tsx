import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Hero from './pages/Hero'
import Browse from './pages/Browse'
import Write from './pages/Write'
import LetterPage from './pages/LetterPage'
import About from './pages/About'
import Support from './pages/Support'
import NotFound from './pages/NotFound'

export default function App(){
  return(
    <Routes>
      <Route element={<Layout/>}>
        <Route index element={<Hero/>} />
        <Route path='browse' element={<Browse/>} />
        <Route path='write' element={<Write/>} />
        <Route path="letter/:id" element={<LetterPage />} />
        <Route path='about' element={<About/>} />
        <Route path='support' element={<Support/>} />
        <Route path='*' element={<NotFound/>} />
      </Route>
    </Routes>
  )
}