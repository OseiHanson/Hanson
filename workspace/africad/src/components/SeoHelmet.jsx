export default function SeoHelmet({ title, description }) {
  if (title) {
    document.title = title
  }
  if (description) {
    const el = document.querySelector('meta[name="description"]')
    if (el) el.setAttribute('content', description)
  }
  return null
}