import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './app/home/home'
import InfrastructureDetail from './app/infrastructure/InfrastructureDetail'
import Navbar from './components/Navbar'

function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/infrastructure/:id" element={<InfrastructureDetail />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
