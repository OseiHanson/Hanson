// Replace text content below with AfriCAD mission, vision, values, and founder details.
import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="text-3xl font-bold">About AfriCAD</motion.h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Mission</h2>
          <p className="mt-2 text-black/70">Empower learners with practical CAD/CAM skills to drive innovation and manufacturing across Africa.</p>
        </div>
        <div className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Vision</h2>
          <p className="mt-2 text-black/70">Become the go-to platform for accessible, industry-ready CAD/CAM training in Africa.</p>
        </div>
        <div className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Values</h2>
          <p className="mt-2 text-black/70">Accessibility, Excellence, Community, and Real-world Outcomes.</p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-[240px,1fr]">
        <div className="h-60 w-full rounded-lg border border-black/10 bg-primary/10" aria-label="Founder photo placeholder" />
        <div>
          <h3 className="text-2xl font-semibold">Founder</h3>
          <p className="mt-2 text-black/70">This is a placeholder bio. Replace with the founder's story, background, and passion for enabling makers through CAD/CAM training. Share key milestones and goals.</p>
        </div>
      </div>
    </div>
  )
}