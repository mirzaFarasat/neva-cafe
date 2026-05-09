'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useLang } from '@/lib/LangContext'

const navItems = [
  { href: '/',        tr: 'Ana Sayfa',   en: 'Home' },
  { href: '/events',  tr: 'Etkinlikler', en: 'Events' },
  { href: '/menu',    tr: 'Menü',        en: 'Menu' },
  { href: '/about',   tr: 'Hakkımızda',  en: 'About' },
  { href: '/contact', tr: 'İletişim',    en: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { lang, toggle, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
  }, [menuOpen])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <nav
      id="navbar"
      className={`navbar${scrolled ? ' scrolled' : ''}`}
    >
      <Link href="/" className="nav-logo">
        <span>N</span>EVA
      </Link>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
        {navItems.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`nav-link${pathname === item.href ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.tr, item.en)}
            </Link>
          </li>
        ))}
        <li>
          <button className="nav-lang-btn" onClick={toggle}>
            {lang === 'tr' ? 'TR / EN' : 'EN / TR'}
          </button>
        </li>
      </ul>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      <button
        className="nav-close-btn"
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
      >
        ✕
      </button>
    </nav>
  )
}
