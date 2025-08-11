import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SeoHelmet from '../components/SeoHelmet.jsx'

export default function Home() {
  return (
    <div>
      <SeoHelmet title="AfriCAD • CAD/CAM Training" description="Learn AutoCAD, Fusion 360, SolidWorks and more with AfriCAD." />
      <section className="relative overflow-hidden border-b border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-4xl font-bold md:text-5xl"
            >
              Build your future with CAD/CAM skills
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mt-4 text-black/70"
            >
              AfriCAD offers practical, project-based training in AutoCAD, Fusion 360, SolidWorks, and more.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 flex gap-3"
            >
              <Link to="/learning" className="rounded-md bg-primary px-5 py-3 font-medium text-white hover:bg-primary/90">Get Started</Link>
              <Link to="/about" className="rounded-md border border-black/10 px-5 py-3 font-medium hover:bg-primary/10">Learn More</Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-[4/3] w-full rounded-lg border border-black/10 bg-gradient-to-br from-primary/10 to-white" />
            <div aria-hidden className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-2xl" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <h2 className="text-2xl font-semibold">About AfriCAD</h2>
            <p className="mt-2 text-black/70">Our mission is to empower African creators with industry-ready CAD/CAM skills through accessible, high-quality education.</p>
            <Link to="/about" className="mt-4 inline-block text-primary underline">Learn more</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
            <h2 className="text-2xl font-semibold">Software Training</h2>
            <p className="mt-2 text-black/70">AutoCAD, Fusion 360, SolidWorks, SoilWorks, and more. Hands-on projects, quizzes, and feedback.</p>
            <Link to="/services" className="mt-4 inline-block text-primary underline">Explore services</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}