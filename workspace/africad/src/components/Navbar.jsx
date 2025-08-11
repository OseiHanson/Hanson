import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-primary text-white' : 'text-black hover:bg-primary/10'
    }`

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-black/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary" aria-label="AfriCAD logo" />
          <span className="text-lg font-semibold">AfriCAD</span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>

          <div className="relative" onMouseEnter={() => setIsServicesOpen(true)} onMouseLeave={() => setIsServicesOpen(false)}>
            <button className="px-3 py-2 rounded-md text-sm font-medium text-black hover:bg-primary/10" aria-haspopup="menu" aria-expanded={isServicesOpen}>
              Services
            </button>
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-44 rounded-md border border-black/10 bg-white p-2 shadow-lg"
                  role="menu"
                >
                  <NavLink to="/services" className={({ isActive }) => `block rounded px-3 py-2 text-sm ${isActive ? 'bg-primary text-white' : 'hover:bg-primary/10'}`}>Software</NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          <NavLink to="/qa" className={navLinkClass}>Q&A</NavLink>
          <NavLink to="/learning" className={({ isActive }) => `ml-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 ${isActive ? 'ring-2 ring-primary/40' : ''}`}>Get Started</NavLink>
        </div>

        <button className="md:hidden inline-flex items-center rounded p-2 hover:bg-primary/10" aria-label="Toggle menu" onClick={() => setIsMenuOpen((v) => !v)}>
          <span className="i-bars h-5 w-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-black/10 bg-white"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2">
              <NavLink to="/" onClick={() => setIsMenuOpen(false)} className={navLinkClass}>Home</NavLink>
              <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className={navLinkClass}>About</NavLink>
              <NavLink to="/services" onClick={() => setIsMenuOpen(false)} className={navLinkClass}>Services</NavLink>
              <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className={navLinkClass}>Contact</NavLink>
              <NavLink to="/qa" onClick={() => setIsMenuOpen(false)} className={navLinkClass}>Q&A</NavLink>
              <NavLink to="/learning" onClick={() => setIsMenuOpen(false)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90">Get Started</NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}