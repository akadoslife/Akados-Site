import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="font-black text-akados-primary text-lg">AKADOS</div>
          <p className="mt-2 text-neutral-600">Balance performance and wellbeing — every day.</p>
        </div>
        <div className="space-y-2">
          <div className="font-semibold">Explore</div>
          <div className="flex flex-col">
            <Link href="/how-it-works">How It Works</Link>
            <Link href="/who">Who It’s For</Link>
            <Link href="/playbooks">Playbooks</Link>
            <Link href="/ambassadors">Ambassadors</Link>
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-semibold">Trust</div>
          <div className="flex flex-col">
            <Link href="/about#privacy">Privacy</Link>
            <Link href="/about#safeguarding">Safeguarding</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-neutral-500 pb-8">© Akados 2025</div>
    </footer>
  );
}
