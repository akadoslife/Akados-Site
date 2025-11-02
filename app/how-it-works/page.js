export const metadata = { title: 'How It Works · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">How It Works</h1>
      
<section className="grid md:grid-cols-4 gap-4">
  {['RCI Signals','RCI Navigator','RCI Journey','RCI Dashboard'].map(x => <div key={x} className="card">{x}</div>)}
</section>
<section className="grid md:grid-cols-3 gap-4">
  {['Feature (automation)','Playbook (human toolkit)','Policy (governance)'].map(x => <div key={x} className="card">{x}</div>)}
</section>
<section className="card">Six Dimensions: Physical · Emotional · Mental · Social · Spiritual · Intentional</section>
<section className="card">Demo Snapshot (preview)</section>

    </div>
  )
}