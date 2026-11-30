import { NAV_ITEMS } from '../constants/navigation'

export function Header() {
  return (
    <header className="header">
      <span className="header-logo">ORBIT</span>
      <nav className="header-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`header-nav-link ${item.id === 'home' ? 'active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <button type="button" className="btn-primary header-cta">
        Записаться
      </button>
    </header>
  )
}
