export const metadata = { title: 'Schools & Clubs · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-16">
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-akados-primary">Schools & Clubs</h1>
        <p className="text-lg text-neutral-700">Proof of student growth without extra marking or meetings.</p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">The challenge</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>Teachers overloaded with tracking and admin work.</li>
            <li>Student wellbeing metrics fragmented or anecdotal.</li>
            <li>Parents lack visibility between home and school efforts.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">Akados Partner Cohorts</h2>
          <ul className="list-disc ml-6 text-neutral-700 space-y-2">
            <li>Student RCI snapshots and 30-day Journeys at scale.</li>
            <li>Aggregate dashboards for heads and counselors.</li>
            <li>Safeguarding and consent baked into every workflow.</li>
          </ul>
          <a href="/contact" className="btn mt-4">Book a Pilot</a>
        </div>
      </section>

      <section className="card text-center space-y-3">
        <h3 className="font-semibold text-lg">Pilot impact example</h3>
        <p className="text-neutral-700">30-day cohort: +18% deep-work hours, −25% stress variance, teacher review time cut in half.</p>
      </section>
    </div>
  );
}
