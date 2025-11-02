export const metadata = { title: 'Who It’s For · Akados' };
export default function Page() {
  return (
    <div className="container section space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight">Who It’s For</h1>
      
<section className="grid md:grid-cols-3 gap-4">
  {[
    ['Families & Youth','/who/families'],
    ['Students & Young Adults','/who/students'],
    ['Schools & Clubs','/who/schools'],
    ['Employers & Teams','/who/employers'],
    ['Practitioners & Coaches','/who/practitioners'],
    ['Seniors & Caregivers','/who/seniors'],
  ].map(([label, href]) => (
    <a key={href} href={href} className="card hover:shadow-md transition">
      <div className="font-semibold">{label}</div>
      <div className="mt-2 text-sm text-neutral-600">Explore plans →</div>
    </a>
  ))}
</section>

    </div>
  )
}