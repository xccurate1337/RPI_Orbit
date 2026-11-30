import { PROCESS_STEPS } from '../constants/navigation'

export function ProcessCards() {
  return (
    <section className="bottom-section">
      <div className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <div key={step.number} className="process-card">
            <span className="process-number">{step.number}</span>
            <span className="process-title">{step.title}</span>
          </div>
        ))}
      </div>
      <div className="variant-label">ВАРИАНТ 15 / 30</div>
    </section>
  )
}
