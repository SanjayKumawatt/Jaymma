import React from 'react'
import HeroSection from '../Components/HeroSection'
import ProductGrid from '../Components/ProductGrid'
import AboutSection from '../Components/AboutSection'
import CTASection from '../Components/CTASection'
import PopularSpices from '../Components/PopularSpices'

const Home = () => {
  return (
    <div>
        <HeroSection/>
        <ProductGrid/>
        <AboutSection/>
        <CTASection/>
        <PopularSpices/>
    </div>
  )
}

export default Home