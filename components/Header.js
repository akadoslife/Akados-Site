import Link from 'next/link';

export default function Header() {
  const nav = [
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/who', label: 'Who It’s For' },
    { href: '/playbooks', label: 'Playbooks' },
    { href: '/ambassadors', label: 'Ambassadors' },
    { href: '/about', label: 'About' },
  ];
  return (
    <header className="border-b">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-black tracking-wide text-akados-primary text-xl">AKADOS</Link>
        <nav className="hidden md:flex gap-6">
          {nav.map(n => <Link key={n.href} href={n.href} className="hover:text-akados-primary">{n.label}</Link>)}
        </nav>
        <Link href="/snapshot" className="btn">Start Your Snapshot</Link>
      </div>
    </header>
  );
}
