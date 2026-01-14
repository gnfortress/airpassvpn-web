import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import './legal-pages.css'
import './additional-styles.css'
import './pricing-styles.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Servers from './components/Servers'
import WhyAirPass from './components/WhyAirPass'
import Security from './components/Security'
import Pricing from './components/Pricing'
import Download from './components/Download'
import Footer from './components/Footer'
import Modal from './components/Modal'

// 법적 문서 페이지
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Refund from './pages/Refund'
import DeleteAccount from './pages/DeleteAccount'
import FAQ from './pages/FAQ'

// 메인 페이지 컴포넌트
function HomePage({ onDownloadClick }) {
  return (
    <>
      <Header />
      <Hero onDownloadClick={onDownloadClick} />
      <Features />
      <Servers />
      <WhyAirPass />
      <Security />
      <Pricing />
      <Download onDownloadClick={onDownloadClick} />
      <Footer />
    </>
  )
}

function App() {
  const [showModal, setShowModal] = useState(false)

  const handleDownloadClick = () => {
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* 메인 페이지 */}
          <Route 
            path="/" 
            element={<HomePage onDownloadClick={handleDownloadClick} />} 
          />
          
          {/* 법적 문서 페이지들 */}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
        
        <Modal show={showModal} onClose={handleCloseModal} />
      </div>
    </Router>
  )
}

export default App
