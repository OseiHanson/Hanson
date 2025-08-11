// Adjust quiz questions by editing the `questions` array. The forms are placeholders; connect to your backend as needed.
import { useState } from 'react'

const questions = [
  {
    q: 'Which software is primarily used for parametric modeling and CAM?',
    options: ['AutoCAD', 'Fusion 360', 'SolidWorks', 'Photoshop'],
    answer: 1,
  },
  {
    q: 'What does CAD stand for?',
    options: ['Computer Aided Drawing', 'Computer Aided Design', 'Calculated Assisted Design', 'Computer Art Design'],
    answer: 1,
  },
  {
    q: 'Which of these is commonly used for mechanical assemblies?',
    options: ['Microsoft Word', 'SolidWorks', 'Figma', 'Excel'],
    answer: 1,
  },
]

export default function Learning() {
  const [selected, setSelected] = useState(Array(questions.length).fill(null))
  const [score, setScore] = useState(null)

  const submitQuiz = () => {
    const s = selected.reduce((acc, val, i) => acc + (val === questions[i].answer ? 1 : 0), 0)
    setScore(s)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Learning Hub</h1>
      <p className="mt-2 text-black/70">Upload videos (placeholder), submit assignments, and test yourself with a quick quiz.</p>

      <section className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Upload a training video (placeholder)</h2>
          <input type="file" className="mt-3 w-full cursor-pointer rounded border border-black/10 p-2" aria-label="Video file input" />
        </div>

        <div className="rounded-lg border border-black/10 p-5">
          <h2 className="text-xl font-semibold">Student submission</h2>
          <form className="mt-3 grid gap-3">
            <input className="rounded border border-black/10 p-2" placeholder="Your name" aria-label="Name" />
            <input type="email" className="rounded border border-black/10 p-2" placeholder="Email" aria-label="Email" />
            <textarea className="min-h-32 rounded border border-black/10 p-2" placeholder="Submission details" aria-label="Submission details" />
            <button type="button" className="rounded bg-primary px-4 py-2 text-white">Submit</button>
          </form>
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-black/10 p-5">
        <h2 className="text-xl font-semibold">Quick Quiz</h2>
        <div className="mt-3 grid gap-4">
          {questions.map((item, idx) => (
            <div key={idx} className="rounded border border-black/10 p-3">
              <p className="font-medium">{idx + 1}. {item.q}</p>
              <div className="mt-2 grid gap-2">
                {item.options.map((opt, i) => (
                  <label key={i} className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name={`q-${idx}`}
                      checked={selected[idx] === i}
                      onChange={() => setSelected((s) => { const c = [...s]; c[idx] = i; return c })}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={submitQuiz} className="mt-4 rounded bg-primary px-4 py-2 text-white">Submit Quiz</button>
        {score !== null && (
          <p className="mt-3">Score: {score} / {questions.length}</p>
        )}
      </section>
    </div>
  )
}