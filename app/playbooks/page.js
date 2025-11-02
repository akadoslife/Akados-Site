export const metadata = { title: 'Playbooks & Toolkits · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Playbooks & Toolkits</h1>
      
<section className="grid md:grid-cols-3 gap-4">
  {['Focus & Learning','Digital Balance','Sleep & Energy','Recovery & Performance','Belonging & Connection','Caregiver & Partner Tracks','Season Planner'].map(x => <div key={x} className="card">{x}</div>)}
</section>

    </div>
  )
}