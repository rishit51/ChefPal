
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './components/Home/Home'
import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import Header from './components/Header/Head'
import Footer from './components/Footer/Footer'
import Navbar from './components/Header/NavBar'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
      </Routes>

      <Footer/>
    </BrowserRouter>
  )
}

export default App
