import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProcessCards } from './components/ProcessCards'

export function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Hero />
      </main>
      <ProcessCards />
    </div>
  )
}

export default App
