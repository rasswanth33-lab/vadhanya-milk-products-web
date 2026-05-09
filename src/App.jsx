import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandStory from './components/BrandStory'
import ProductShowcase from './components/ProductShowcase'
import Lifestyle from './components/Lifestyle'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans text-wood-deep bg-milk overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <ProductShowcase />
        <Lifestyle />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
