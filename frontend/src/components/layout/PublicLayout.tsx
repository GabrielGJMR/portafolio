import { Outlet } from 'react-router-dom'
import { NeuralCanvas } from '../ui/NeuralCanvas'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function PublicLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <NeuralCanvas variant="dark" className="fixed inset-0 z-0 h-full w-full" />
      <div className="relative z-10 flex min-h-dvh flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
