// Update contact details below as needed for AfriCAD.
export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contact</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <form className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Send us a message</h2>
          <div className="mt-3 grid gap-3">
            <input className="rounded border border-black/10 p-2" placeholder="Name" aria-label="Name" />
            <input type="email" className="rounded border border-black/10 p-2" placeholder="Email" aria-label="Email" />
            <textarea className="min-h-32 rounded border border-black/10 p-2" placeholder="Message" aria-label="Message" />
            <button type="button" className="rounded bg-primary px-4 py-2 text-white">Submit</button>
          </div>
        </form>

        <div className="grid gap-4">
          <div className="aspect-video w-full rounded-lg border border-black/10 bg-primary/10" aria-label="Map placeholder" />
          <div className="rounded-lg border border-black/10 p-4">
            <p className="font-medium">AfriCAD</p>
            <p className="text-black/70">Phone: +233 543830824</p>
            <p className="text-black/70">Email: africad631@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}