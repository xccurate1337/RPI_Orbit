import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProcessCards } from './components/ProcessCards'
import { SectionStub } from './components/SectionStub'
import { BookingModal } from './components/BookingModal'

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <div className="app">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <main className="main-content">
        {activeSection === 'home' ? (
          <Hero onLearnMore={() => setActiveSection('platform')} />
        ) : (
          <SectionStub
            sectionId={activeSection}
            onBackHome={() => setActiveSection('home')}
          />
        )}
      </main>
      <ProcessCards />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  )
}

export default App
