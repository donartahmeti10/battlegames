import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Begin from '../../components/Begin/Begin'
import Store from '../../components/Store/Store'
import Place from '../../components/Place/Place'
import Build from '../../components/Build/Build'
import Topgames from '../../components/Top/Top-games'
import Enjoy from '../../components/Enjoy/Enjoy'
import Tournaments from '../../components/Tournaments/Tournaments'
import Explore from '../../components/Explore/Explore'
import Engine from '../../components/Engine/Engine'
import Mobile from '../../components/Mobile/Mobile'
import Update from '../../components/Updates/Update'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Begin />
      <Store />
      <Place />
      <Build />
      <Topgames />
      <Enjoy />
      <Tournaments />
      <Explore />
      <Engine />
      <Mobile />
      <Update />
      <Footer />
    </div>
  )
}

export default Home