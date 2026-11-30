import { PROCESS_STEPS } from '../constants/navigation'

export function ProcessCards() {
  return (
    <section>
      {PROCESS_STEPS.map((step) => (
        <div key={step.number}>
          <span>{step.number}</span>
          <span>{step.title}</span>
        </div>
      ))}
    </section>
  )
}
