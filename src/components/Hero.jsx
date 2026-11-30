export function Hero({ onLearnMore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">ОТКРОЙТЕ БОЛЬШЕ</p>
        <h1 className="hero-title">
          Всё нужное —
          <br />
          в одном месте
        </h1>
        <p className="hero-subtitle">
          Мы соединяем функциональность, выразительный
          <br />
          визуальный язык и внимание к деталям.
        </p>
        <button type="button" className="btn-primary hero-cta" onClick={onLearnMore}>
          Узнать больше
        </button>
      </div>
      <div className="hero-visual">
        <div className="circle circle-blue" />
        <div className="circle circle-amber" />
        <div className="circle circle-white" />
      </div>
    </section>
  )
}
