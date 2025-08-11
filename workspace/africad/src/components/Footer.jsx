export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-auto border-t border-black/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Twitter" className="hover:text-primary">T</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-primary">in</a>
            <a href="#" aria-label="YouTube" className="hover:text-primary">YT</a>
          </div>
          <p className="text-sm text-black/70">© {year} AfriCAD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}