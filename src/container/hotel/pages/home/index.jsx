import React from 'react'
import HotelStyle from "../../hotel.style"
import Header from "../../header/hedaer"
import RoomWrapper from '../../room/room'
import Services from '../../services/services'
import Banner from '../../banner/banner'
import About from '../../about/about'
import Events from '../../events/events'
import Cta from '../../cta/cta'
import Video from '../../video/video'
import FollowOnInstagram from '../../follow-on-instagram/follow-on-instagram'
import Footer from '../../footer/footer'
import NewsLetter from '../../newsletter/newsletter'
import Testimonials from '../../testimonials/testimonial'

function Home() {
  return (
    <div id="home">
      <>
        <HotelStyle />
        <Header />
        <Banner/>
        <About/>
        <RoomWrapper/>
        <Cta/>
        <Video/>
        <Services/>
        <Events/>
        <Testimonials/>
        <FollowOnInstagram/>
        <NewsLetter/>
        <Footer/>
      </>
    </div>
  )
}

export default Home
