export const metadata = { title: 'Practitioners & Coaches · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-16">
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-akados-primary">Practitioners & Coaches</h1>
        <p className="text-lg text-neutral-700">Streamline onboarding, show measurable impact, and keep clients longer.</p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">Current pain</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>Sessions start from scratch — no quick readiness view.</li>
            <li>Hard to prove outcomes or track habits across weeks.</li>
            <li>Admin drain from forms, notes, and follow-ups.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">RCI Pro License</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>Client snapshots + personalized 1-pager Journeys.</li>
            <li>Practitioner dashboard to track KPIs and progress.</li>
            <li>White-label PDFs, consent templates, and rev-share access.</li>
          </ul>
          <a href="/contact" className="btn mt-4">Apply for RCI Pro</a>
        </div>
      </section>

      <section className="card text-center space-y-3">
        <h3 className="font-semibold text-lg">Outcome spotlight</h3>
        <p className="text-neutral-700">Avg retention +22%, client stress variance ↓30%, onboarding time −40%.</p>
      </section>
    </div>
  );
}
