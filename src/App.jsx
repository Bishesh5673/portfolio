import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Header from './components/Header'

function App() {
  return (
    <div className='bg-black m-0 mt-0 pt-2.5'> 
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* <Home/>
      <About/>
      <Contact/> */}
    </div>
  )
}

export default App
