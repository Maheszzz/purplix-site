import { type ReactNode, useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { brand, profileLinks } from '../data/siteContent'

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
      <header className="flex items-center justify-between py-4 px-6 md:px-12 fixed top-0 w-full z-50 bg-[#0b0b0f]/75 backdrop-blur-md border-b border-white/10">
        <NavLink className="flex items-center gap-2" to="/" aria-label={`${brand.name} home`}>
          <img src={brand.logoIcon} alt="" className="h-8 w-8 object-contain" aria-hidden="true" />
          <span className="font-bold text-xl tracking-tight text-white">{brand.name}</span>
        </NavLink>
        <nav className="hidden lg:flex items-center gap-6">
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/">Home</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/services">Services</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/portfolio">Portfolio</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/case-studies">Case Studies</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/about">About</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/blog">Blog</NavLink>
          <NavLink className="text-sm font-medium text-gray-400 hover:text-white transition-colors" to="/contact">Contact</NavLink>
        </nav>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <button type="button" className="text-sm font-medium text-gray-300 hover:text-white transition-colors py-2 px-3 border border-white/10 rounded-full hover:bg-white/5" aria-haspopup="true">
              Support
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-[#13131a] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col p-2 z-50" aria-label="Support contacts">
              <a className="text-sm text-gray-400 hover:text-white hover:bg-white/5 py-2 px-3 rounded-lg transition-colors" href="tel:+919790341157" aria-label="Call 9790341157">
                Call 9790341157
              </a>
              <a className="text-sm text-gray-400 hover:text-white hover:bg-white/5 py-2 px-3 rounded-lg transition-colors" href="https://wa.me/919790341157" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquire 9790341157">
                WhatsApp 9790341157
              </a>
              <a className="text-sm text-gray-400 hover:text-white hover:bg-white/5 py-2 px-3 rounded-lg transition-colors" href="tel:+919944715881" aria-label="Call 9944715881">
                Call 9944715881
              </a>
              <a className="text-sm text-gray-400 hover:text-white hover:bg-white/5 py-2 px-3 rounded-lg transition-colors" href="https://wa.me/919944715881" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquire 9944715881">
                WhatsApp 9944715881
              </a>
            </div>
          </div>
          <NavLink className="hidden sm:flex text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 py-2.5 px-5 rounded-full transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]" to="/contact">
            Book Free Consultation
          </NavLink>
          <button type="button" className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Theme toggle placeholder">
            ◐
          </button>
          <button type="button" className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Settings placeholder">
            ⚙
          </button>
          <button type="button" className="lg:hidden text-gray-300 hover:text-white p-2" aria-label="Open navigation menu" ref={mobileToggleRef} onClick={() => setIsMobileMenuOpen((open) => !open)}>
            ☰
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-[#0b0b0f]/95 backdrop-blur-xl z-40 flex flex-col items-center pt-8 gap-6 overflow-y-auto" ref={mobileMenuRef}>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/" onClick={closeMobileMenu}>Home</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/services" onClick={closeMobileMenu}>Services</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/portfolio" onClick={closeMobileMenu}>Portfolio</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/case-studies" onClick={closeMobileMenu}>Case Studies</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/about" onClick={closeMobileMenu}>About</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/blog" onClick={closeMobileMenu}>Blog</NavLink>
          <NavLink className="text-xl font-medium text-gray-300 hover:text-white" to="/contact" onClick={closeMobileMenu}>Contact</NavLink>
          <div className="w-12 h-px bg-white/20 my-2"></div>
          <a className="text-gray-400 hover:text-white" href="tel:+919790341157">Call 9790341157</a>
          <a className="text-gray-400 hover:text-white" href="https://wa.me/919790341157" target="_blank" rel="noopener noreferrer">WhatsApp 9790341157</a>
          <a className="text-gray-400 hover:text-white" href="tel:+919944715881">Call 9944715881</a>
          <a className="text-gray-400 hover:text-white" href="https://wa.me/919944715881" target="_blank" rel="noopener noreferrer">WhatsApp 9944715881</a>
        </div>
      )}

      <main className="pt-24">{children}</main>

      <footer className="mt-auto py-12 px-6 border-t border-white/5 flex flex-col items-center justify-center text-center gap-4 bg-gradient-to-b from-transparent to-black/20">
        <p className="text-sm font-medium text-gray-300">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p className="text-sm text-gray-500 max-w-md">{brand.tagline}</p>
        <div className="flex flex-wrap justify-center gap-6 mt-4">
          <a className="text-sm text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-[#b9a4ff]" href={profileLinks.github} target="_blank" rel="noopener noreferrer">
            GitHub (Mahes)
          </a>
          <a className="text-sm text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-[#b9a4ff]" href={profileLinks.teamGithub} target="_blank" rel="noopener noreferrer">
            GitHub (Jeron)
          </a>
          <a className="text-sm text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-[#b9a4ff]" href={profileLinks.email}>Email</a>
          <a className="text-sm text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-[#b9a4ff]" href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>

      <NavLink className="fixed bottom-6 right-6 z-40 bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium py-3 px-6 rounded-full shadow-[0_10px_30px_rgba(124,58,237,0.4)] hover:shadow-[0_10px_40px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-1" to="/contact">
        Book a Strategy Call
      </NavLink>
    </div>
  )
}

export default PageShell
