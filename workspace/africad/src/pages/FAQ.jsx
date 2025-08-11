// Update Q&A items by editing the `faqs` array below.
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const faqs = [
  { q: 'What is AfriCAD?', a: 'An online CAD/CAM training platform offering hands-on courses and resources.' },
  { q: 'Which software do you teach?', a: 'AutoCAD, Fusion 360, SolidWorks, SoilWorks, and more.' },
  { q: 'Do you offer certificates?', a: 'Yes, certificates are provided upon course completion.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold">Q&A</h1>
      <div className="mt-6 divide-y divide-black/10 rounded border border-black/10">
        {faqs.map((item, idx) => {
          const isOpen = idx === openIndex
          return (
            <div key={idx}>
              <button
                className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-primary/10"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="font-medium">{item.q}</span>
                <span>{isOpen ? '-' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden px-4"
                  >
                    <div className="pb-4 text-black/70">{item.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}