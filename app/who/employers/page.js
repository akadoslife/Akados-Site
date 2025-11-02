export const metadata = { title: 'Employers · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Employers</h1>
      
<section className="grid md:grid-cols-2 gap-6">
  <div className="card">
    <div className="font-semibold">Top pains we solve</div>
    <ul className="list-disc ml-6 mt-2 text-neutral-700">
      <li>Overwhelm → 3–5 actions weekly</li>
      <li>Invisible wins → KPI tiles + reviews</li>
      <li>Misaligned roles → RASCI + ENV</li>
    </ul>
  </div>
  <div className="card">
    <div className="font-semibold">What you get</div>
    <ul className="list-disc ml-6 mt-2 text-neutral-700">
      <li>RCI Signals → Navigator</li>
      <li>30–90 day Journey (1-pager)</li>
      <li>Dashboard + nudges</li>
    </ul>
    <a href="/snapshot" className="btn mt-4">Start Now</a>
  </div>
</section>

    </div>
  )
}