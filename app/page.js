export const metadata = { title: 'Akados · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Akados</h1>
      
<section className="grid md:grid-cols-2 gap-8 items-center">
  <div className="space-y-6">
    <h2 className="text-3xl font-semibold">Balance performance and wellbeing — every day.</h2>
    <p className="text-neutral-700">Akados turns awareness into focused, keepable actions with measurable progress in 14 days.</p>
    <div className="flex gap-3">
      <a href="/snapshot" className="btn">Start Your Snapshot</a>
      <a href="/how-it-works" className="link">See how it works</a>
    </div>
  </div>
  <div className="card">RCI Flow: Signals → Navigator → Journey → Dashboard</div>
</section>
<section className="grid md:grid-cols-3 gap-6">
  <div className="card"><div className="font-semibold">Less overwhelm</div><p className="text-neutral-600 mt-2">3–5 actions per week. Do-Less first.</p></div>
  <div className="card"><div className="font-semibold">Visible progress</div><p className="text-neutral-600 mt-2">3–6 KPIs with weekly reviews.</p></div>
  <div className="card"><div className="font-semibold">Privacy-first</div><p className="text-neutral-600 mt-2">Consent by role, least-privilege access.</p></div>
</section>

    </div>
  )
}