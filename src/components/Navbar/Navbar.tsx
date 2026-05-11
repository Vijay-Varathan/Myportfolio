import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import ThemeToggle from '../UI/ThemeToggle';

const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/80 backdrop-blur-md border-b border-surface-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-display font-bold text-2xl tracking-tight"
        >
          <span className="text-gradient">VK</span>
          <span className="text-main/20 ml-1">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '');
            return (
              <li key={href}>
                <button
                  onClick={() => handleNavClick(href)}
                  className={`px-4 py-2 rounded-xl font-body text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-main/60 hover:text-main hover:bg-surface-secondary'
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="mailto:vijay.v2215@gmail.com"
            className="btn-primary text-sm py-2.5 px-6"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-main/70 hover:text-main hover:bg-surface-secondary transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-surface/95 backdrop-blur-xl border-b border-surface-border px-6 py-6 flex flex-col gap-2">
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNavClick(href)}
              className="text-left px-4 py-3 rounded-xl font-body text-base font-medium text-main/70 hover:text-main hover:bg-surface-secondary transition-all"
            >
              {label}
            </button>
          ))}
          <a
            href="mailto:vijay.v2215@gmail.com"
            className="mt-4 btn-primary text-base py-4 justify-center"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}
