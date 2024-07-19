import React from 'react'
import HotelStyle from "../../hotel.style"
import Header from "../../header/hedaer"
import RoomWrapper from '../../room/room'
import Services from '../../services/services'
import Events from '../../events/events'

function Home() {
  return (
    <div id="home">
      <>
        <HotelStyle />
        <Header />
        <RoomWrapper/>
        <Services/>
        <Events/>
      </>
    </div>
  )
}

export default Home
