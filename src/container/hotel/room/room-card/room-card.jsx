import React from "react"
import RoomOneImage from "../../../../common/assets/images/hotel/rooms/room-image-one.webp"
import { TbBed } from "react-icons/tb"
import { BsPerson } from "react-icons/bs"
import { BiRectangle } from "react-icons/bi"
import RoomCardStyle from "./room-card.style"

function RoomCard() {
  return (
    <RoomCardStyle>
      <div className="room-card-content">
        <div className="room-card-image mb-20">
          <img src={RoomOneImage} alt="Image of a Hotel Room" />
          <div className="card-price">
            <span>from</span>
            <span className="site-title site-title-medium">$59</span>
          </div>
        </div>
        <div className="room-card-info">
          <div className="room-info-details mb-10">
            <div className="room-card-items">
              <span className="room-items-image">
                <BiRectangle />
              </span>
              <span className="room-items-title">120M2</span>
            </div>
            <div className="room-card-items">
              <span className="room-items-image">
                <BsPerson />
              </span>
              <span className="room-items-title">1-5 PERSON</span>
            </div>
            <div className="room-card-items">
              <span className="room-items-image">
                <TbBed />
              </span>
              <span className="room-items-title">4 KING BEDS</span>
            </div>
          </div>
          <h3 className="site-title site-title-medium">Family Penthouse </h3>
        </div>
      </div>
    </RoomCardStyle>
  )
}

export default RoomCard
