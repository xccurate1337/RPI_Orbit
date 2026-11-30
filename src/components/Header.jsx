import { NAV_ITEMS } from '../constants/navigation'

export function Header({ activeSection, onSelectSection, onOpenBooking }) {
  return (
    <header className="header">
      <button
        type="button"
        className="header-logo"
        onClick={() => onSelectSection('home')}
      >
        ORBIT
      </button>
      <nav className="header-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`header-nav-link ${activeSection === item.id ? 'active' : ''}`}
            aria-current={activeSection === item.id ? 'page' : undefined}
            onClick={() => onSelectSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <button type="button" className="btn-primary header-cta" onClick={onOpenBooking}>
        Записаться
      </button>
    </header>
  )
}
