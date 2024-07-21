import React from 'react'
import HotelStyle from "../../hotel.style"
import Header from "../../header/hedaer"
import RoomWrapper from '../../room/room'
import Banner from '../../banner/banner'
import About from '../../about/about'

function Home() {
  return (
    <div id="home">
      <>
        <HotelStyle />
        <Header />
        <Banner/>
        <About/>
        <RoomWrapper/>
      </>
    </div>
  )
}

export default Home
