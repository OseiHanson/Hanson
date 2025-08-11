// Edit the services array to add/remove software items and descriptions.
import { motion } from 'framer-motion'

const services = [
  { title: 'AutoCAD', desc: '2D/3D drafting and design fundamentals.', icon: '🛠️' },
  { title: 'Fusion 360', desc: 'Parametric modeling, CAM, and simulation.', icon: '🌀' },
  { title: 'SolidWorks', desc: 'Assembly design and mechanical modeling.', icon: '⚙️' },
  { title: 'SoilWorks', desc: 'Geotechnical modeling basics and workflows.', icon: '🏗️' },
]

export default function Services() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Software Training</h1>
      <p className="mt-2 text-black/70">Select a software to learn. Each course includes projects, quizzes, and feedback.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            whileHover={{ y: -4 }}
            className="rounded-lg border border-black/10 p-5 shadow-sm hover:shadow-md"
          >
            <div className="text-3xl">{s.icon}</div>
            <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
            <p className="mt-1 text-black/70">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}