export const metadata = { title: 'Contact / Start · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Contact / Start</h1>
      
<form className="card grid gap-4 max-w-xl">
  <div className="grid gap-2">
    <label className="text-sm">Name</label>
    <input className="border rounded-xl p-2" placeholder="Your name" />
  </div>
  <div className="grid gap-2">
    <label className="text-sm">Email</label>
    <input className="border rounded-xl p-2" type="email" placeholder="you@domain.com" />
  </div>
  <div className="grid gap-2">
    <label className="text-sm">I’m interested in</label>
    <select className="border rounded-xl p-2">
      <option>Individual / Family</option>
      <option>School / Club</option>
      <option>Employer / Team</option>
      <option>Practitioner</option>
      <option>Other</option>
    </select>
  </div>
  <button className="btn">Send</button>
</form>

    </div>
  )
}