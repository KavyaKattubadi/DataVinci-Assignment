import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import CheckboxDemo from './pages/CheckboxDemo.jsx'

export default function App(){
  const [page, setPage] = useState('home')
  return (
    <div>
      <Navbar onNavigate={setPage} />
      {page === 'home' ? <Home /> : <CheckboxDemo />}
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} DataVinci Assignment • Built with React + Vite</div>
      </footer>
    </div>
  )
}
