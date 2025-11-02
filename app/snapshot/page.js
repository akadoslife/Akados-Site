export const metadata = { title: 'RCI Snapshot · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">RCI Snapshot</h1>
      
<section className="grid md:grid-cols-2 gap-6 items-start">
  <div className="card">
    <div className="font-semibold">What you’ll get</div>
    <ul className="list-disc ml-6 mt-2 text-neutral-700">
      <li>Your top RCI Signals</li>
      <li>One Do-Less item</li>
      <li>3–5 tailored actions</li>
    </ul>
  </div>
  <div className="card">Sample preview (mock)</div>
</section>
<section className="text-sm text-neutral-600">RCI is not a diagnosis; it’s a readiness snapshot. By continuing you agree to privacy & safeguarding terms.</section>
<a href="#" className="btn">Begin Snapshot</a>

    </div>
  )
}