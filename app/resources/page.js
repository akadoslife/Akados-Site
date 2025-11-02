export const metadata = { title: 'Resources / Journal · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Resources / Journal</h1>
      
<section className="grid md:grid-cols-3 gap-4">
  {['Do Less Before Doing More','Run a 3-Way Growth Huddle','Focus-Time Playbook'].map(x => <div key={x} className="card">{x}</div>)}
</section>

    </div>
  )
}