import React from "react"
import { TbBed } from "react-icons/tb"
import { BsPerson } from "react-icons/bs"
import { BiRectangle } from "react-icons/bi"
import RoomCardStyle from "./room-card.style"

function RoomCard({ title, people, beds, price, image }) {
  return (
    <RoomCardStyle>
      <div className="room-card-content">
        <div className="room-card-image mb-20">
          {/* <GatsbyImage image={image} alt={`Room: ${title}`} loading="lazy" /> */}
          <img src={image.images.fallback.src} alt={`Room: ${title}`} loading="lazy" />
          <div className="card-price">
            <span>from</span>
            <span className="site-title site-title-medium">{price}</span>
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
              <span className="room-items-title">{people} PERSON</span>
            </div>
            <div className="room-card-items">
              <span className="room-items-image">
                <TbBed />
              </span>
              <span className="room-items-title">{beds} KING BEDS</span>
            </div>
          </div>
          <h3 className="site-title site-title-medium">{title} </h3>
        </div>
      </div>
    </RoomCardStyle>
  )
}

export default RoomCard
