import React from 'react'
import React from "react"
import HotelStyle from "../../hotel.style"
import Header from "../../header/hedaer"
import RoomWrapper from '../../room/room'

function Home() {
  return (
    <div id="home">
      <>
        <HotelStyle />
        <Header />
        <RoomWrapper/>
      </>
    </div>
  )
}

export default Home
