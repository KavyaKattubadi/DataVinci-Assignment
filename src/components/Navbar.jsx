import React, { useState } from 'react'

export default function Navbar({ onNavigate }){
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav" role="navigation" aria-label="Main">
      <div className="container nav-inner">
        <div className="brand" aria-label="Brand">
          <span className="dot" />
          <span>NZHC • UMF • MGO</span>
          <span className="badge">Demo</span>
        </div>
        <div className="nav-links" role="menubar">
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('home')}} role="menuitem">Dashboard</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('checkbox')}} role="menuitem">Checkbox Demo</a>
          <a href="https://loom.com" target="_blank" rel="noreferrer" role="menuitem">Loom</a>
        </div>
        <button className="hamburger" aria-label="Open menu" onClick={()=>setOpen(v=>!v)}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>
        </button>
      </div>
      <div className={open ? 'mobile-menu open' : 'mobile-menu'}>
        <div className="container">
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('home'); setOpen(false)}}>Dashboard</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('checkbox'); setOpen(false)}}>Checkbox Demo</a>
          <a href="https://loom.com" target="_blank" rel="noreferrer">Loom</a>
        </div>
      </div>
    </nav>
  )
}
