import { useEffect, useState } from 'react'

export function BookingModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleClose = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    onClose()
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSubmitted(false)
        setName('')
        setEmail('')
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim()) {
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <span className="hero-eyebrow modal-eyebrow">ЗАПИСЬ В ORBIT</span>
          <button type="button" className="modal-close" onClick={handleClose} aria-label="Закрыть">
            ×
          </button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <h2 className="modal-title">Заявка отправлена</h2>
            <p className="modal-text">
              Спасибо, {name}. Мы свяжемся с вами по адресу {email}.
            </p>
            <button type="button" className="btn-primary modal-submit" onClick={handleClose}>
              Готово
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <h2 className="modal-title">Оставить заявку</h2>
            <p className="modal-text">
              Укажите контактные данные, чтобы получить доступ к платформе.
            </p>
            <input
              type="text"
              className="modal-input"
              placeholder="Ваше имя"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <input
              type="email"
              className="modal-input"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" className="btn-primary modal-submit">
              Отправить
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
