'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Scale } from 'lucide-react'

const navLinks = [
  { label: 'หน้าแรก', href: '#home' },
  { label: 'บริการ', href: '#services' },
  { label: 'เกี่ยวกับเรา', href: '#about' },
  { label: 'ทีมงาน', href: '#team' },
  { label: 'ติดต่อเรา', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-visible ${
        scrolled ? 'bg-black shadow-lg' : 'bg-black/90 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors shrink-0">
              <Scale className="w-5 h-5 text-black" strokeWidth={1.5} />
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">เอกพงษ์ ลีเกิล</p>
              <p className="text-gray-400 text-xs">แอนด์ บิสซิเนส</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-gray-300 hover:text-white text-sm font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-5 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors"
          >
            ปรึกษาฟรี
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 px-4">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block text-center py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
                >
                  ปรึกษาฟรี
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
