import { useEffect, useState } from 'react'
import { PROCESS_STEPS } from '../constants/navigation'

export function ProcessCards() {
  const [selectedStep, setSelectedStep] = useState(null)

  useEffect(() => {
    if (!selectedStep) {
      return
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedStep(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedStep])

  return (
    <section className="bottom-section">
      <div className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <button
            key={step.number}
            type="button"
            className={`process-card ${selectedStep?.number === step.number ? 'active' : ''}`}
            onClick={() => setSelectedStep(step)}
          >
            <span className="process-number">{step.number}</span>
            <span className="process-title">{step.title}</span>
          </button>
        ))}
      </div>
      <div className="variant-label">ВАРИАНТ 15 / 30</div>

      {selectedStep && (
        <div className="modal-overlay" onClick={() => setSelectedStep(null)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <span className="hero-eyebrow modal-eyebrow">ЭТАП {selectedStep.number}</span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedStep(null)}
                aria-label="Закрыть"
              >
                ×
              </button>
            </div>
            <h2 className="modal-title">{selectedStep.title}</h2>
            <p className="modal-text">{selectedStep.description}</p>
            <button
              type="button"
              className="btn-primary modal-submit"
              onClick={() => setSelectedStep(null)}
            >
              Понятно
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
