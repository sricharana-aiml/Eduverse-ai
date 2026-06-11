import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import ParticleBackground from './components/ui/ParticleBackground'

const LandingPage   = lazy(() => import('./pages/LandingPage'))
const Dashboard     = lazy(() => import('./pages/Dashboard'))
const HeartExplorer = lazy(() => import('./pages/HeartExplorer'))
const BrainExplorer = lazy(() => import('./pages/BrainExplorer'))
const PhysicsLab    = lazy(() => import('./pages/PhysicsLab'))
const MathLab       = lazy(() => import('./pages/MathLab'))

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="spinner mx-auto" />
        <p className="text-slate-500 text-sm font-medium">Loading EDUVERSE AI...</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative animated-bg min-h-screen">
        <ParticleBackground />
        <div className="relative z-10">
          <Navbar />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/"        element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/heart"   element={<HeartExplorer />} />
              <Route path="/brain"   element={<BrainExplorer />} />
              <Route path="/physics" element={<PhysicsLab />} />
              <Route path="/math"    element={<MathLab />} />
            </Routes>
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  )
}
