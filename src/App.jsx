import { useState } from 'react'
import Header from './components/Header'
import Navbar from './components/Navbar'
import ServicePanel from './components/ServicePanel'
import Banner from './components/Banner'
import IndiaMap from './components/IndiaMap'
import Footer from './components/Footer'

function App() {
  const [fontSize, setFontSize] = useState(16)

  const increaseFont = () => setFontSize(prev => prev + 1)
  const decreaseFont = () => setFontSize(prev => prev - 1)
  const resetFont = () => setFontSize(16)

  return (
    <div style={{ fontSize: `${fontSize}px` }}>
      <Header
        increaseFont={increaseFont}
        decreaseFont={decreaseFont}
        resetFont={resetFont}
      />

      <Navbar />

      <div className="main-layout">
        <ServicePanel />
        <Banner />
        <IndiaMap />
      </div>

      <Footer />
    </div>
  )
}

export default App