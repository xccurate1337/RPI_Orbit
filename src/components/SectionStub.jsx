import { SECTION_CONTENT } from '../constants/navigation'

export function SectionStub({ sectionId, onBackHome }) {
  const content = SECTION_CONTENT[sectionId]

  if (!content) {
    return null
  }

  return (
    <section className="section-stub">
      <p className="hero-eyebrow">{content.eyebrow}</p>
      <h1 className="section-stub-title">{content.title}</h1>
      <p className="section-stub-description">{content.description}</p>
      <button type="button" className="btn-primary hero-cta" onClick={onBackHome}>
        Вернуться на главную
      </button>
    </section>
  )
}
