import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'How it Work', href: '#about' },
  { label: 'Features', href: '#services' },
  { label: 'Pricing', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header" id="home">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Nova home">
          <span>Logo</span>
        </a>
        <div className={`nav-links ${isOpen ? 'nav-links-open' : ''}`}>
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="mobile-cta" href="#get-started" onClick={closeMenu}>Create Account</a>
        </div>

        <a className="desktop-cta" href="#get-started">Create Account</a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      <div id="mobile-navigation" className="sr-only" aria-live="polite">
        {isOpen ? 'Navigation menu expanded' : 'Navigation menu collapsed'}
      </div>
    </header>
  );
}
