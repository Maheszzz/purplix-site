import { type ReactNode, useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { profileLinks } from '../data/siteContent'

type PageShellProps = {
  children: ReactNode
  shellClassName?: string
}

function PageShell({ children, shellClassName = '' }: PageShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement | null>(null)
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null)

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null
      if (!target) return

      const clickedMenu = mobileMenuRef.current?.contains(target)
      const clickedToggle = mobileToggleRef.current?.contains(target)
      if (!clickedMenu && !clickedToggle) closeMobileMenu()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileMenu()
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown, { passive: true })
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileMenuOpen])

  return (
    <div className={`site-shell ${shellClassName}`.trim()}>
      <header className="top-nav">
        <NavLink className="brand" to="/">
          <span className="brand-mark">▲</span>
          <span>YourAgency</span>
        </NavLink>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <NavLink to="/case-studies">Case Studies</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="nav-tools">
          <div className="support-dropdown">
            <button type="button" className="support-toggle" aria-haspopup="true">
              Support
            </button>
            <div className="support-menu" aria-label="Support contacts">
              <a href="tel:+919790341157" aria-label="Call 9790341157">
                Call 9790341157
              </a>
              <a
                href="https://wa.me/919790341157"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp enquire 9790341157"
              >
                WhatsApp 9790341157
              </a>
              <a href="tel:+919944715881" aria-label="Call 9944715881">
                Call 9944715881
              </a>
              <a
                href="https://wa.me/919944715881"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp enquire 9944715881"
              >
                WhatsApp 9944715881
              </a>
            </div>
          </div>
          <NavLink className="nav-cta" to="/contact">
            Book Free Consultation
          </NavLink>
          <button
            type="button"
            className="icon-control"
            aria-label="Theme toggle placeholder"
          >
            ◐
          </button>
          <button
            type="button"
            className="icon-control"
            aria-label="Settings placeholder"
          >
            ⚙
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Open navigation menu"
            ref={mobileToggleRef}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="mobile-menu-panel" ref={mobileMenuRef}>
          <NavLink to="/" onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/services" onClick={closeMobileMenu}>
            Services
          </NavLink>
          <NavLink to="/portfolio" onClick={closeMobileMenu}>
            Portfolio
          </NavLink>
          <NavLink to="/case-studies" onClick={closeMobileMenu}>
            Case Studies
          </NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>
            About
          </NavLink>
          <NavLink to="/blog" onClick={closeMobileMenu}>
            Blog
          </NavLink>
          <NavLink to="/contact" onClick={closeMobileMenu}>
            Contact
          </NavLink>
          <a href="tel:+919790341157">Call 9790341157</a>
          <a href="https://wa.me/919790341157" target="_blank" rel="noopener noreferrer">
            WhatsApp 9790341157
          </a>
          <a href="tel:+919944715881">Call 9944715881</a>
          <a href="https://wa.me/919944715881" target="_blank" rel="noopener noreferrer">
            WhatsApp 9944715881
          </a>
        </div>
      )}

      <main>{children}</main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} YourAgency. All rights reserved.</p>
        <p className="footer-links">
          <a href={profileLinks.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profileLinks.email}>Email</a>
          <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
      </footer>

      <NavLink className="sticky-cta" to="/contact">
        Book a Strategy Call
      </NavLink>
    </div>
  )
}

export default PageShell
