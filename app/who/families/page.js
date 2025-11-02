export const metadata = { title: 'Families & Youth · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-16">
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-akados-primary">Families & Youth</h1>
        <p className="text-lg text-neutral-700">Turn everyday tension into calm, measurable progress — without extra pressure.</p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">The problem we solve</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>Screen and sleep conflicts draining energy and trust.</li>
            <li>No simple rhythm that works for all family members.</li>
            <li>Good intentions — no measurable follow-through.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">What Akados brings</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>10-minute readiness snapshot (RCI Signals) for parent + child.</li>
            <li>Personalized 30-day Journey: 3–5 actions, 1 “Do-Less” first.</li>
            <li>Parent Tracks and family dashboards to stay aligned.</li>
          </ul>
          <a href="/snapshot" className="btn mt-4">Start Your Family Snapshot</a>
        </div>
      </section>

      <section className="card text-center space-y-3">
        <h3 className="font-semibold text-lg">Typical early wins (14 days)</h3>
        <p className="text-neutral-700">Bedtime consistency ↑20%, study focus hours ↑15%, fewer evening arguments.</p>
      </section>
    </div>
  );
}
