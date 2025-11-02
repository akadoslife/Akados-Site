export const metadata = { title: 'Partners · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Partners</h1>
      
<section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
  {['Schools & Clubs','Employers & Teams','Practitioners Network','Tech Integrations'].map(x => <div key={x} className="card">{x} — Book a Pilot</div>)}
</section>

    </div>
  )
}