import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import HeroSection from './sections/HeroSection'
import MenuSection from './sections/MenuSection'
import Divider from './sections/Divider'
import FoodMenu from './sections/FoodMenu'
import EventSection from './sections/EventSection'
import Divider2 from './sections/Divider2'
import OurStory from './sections/OurStory'

const App = () => {
  return (
    <>
      <div className=''>

        <Navbar />

        <HeroSection />

        <MenuSection />

        <Divider />

        <FoodMenu />

        <EventSection />

        <Divider2 />

        <OurStory />

        <Footer />

      </div>
    </>
  )
}

export default App
