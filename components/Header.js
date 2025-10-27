import Link from 'next/link';

const navLinks = [
  { label: 'Featured', href: '#featured' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Tips', href: '#travel-tips' }
];

export default function Header() {
  return (
    <header className="header glass-panel">
      <Link href="/" className="brand">
        <span className="brand-mark">AE</span>
        <span>Atlas &amp; Ember</span>
      </Link>
      <nav className="nav">
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
