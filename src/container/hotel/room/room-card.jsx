import React from "react"
import RoomOneImage from "../../../common/assets/images/hotel/room-1.jpg"

function RoomCard() {
  return <div className="room-card">
  <img
    className="room-card-image  mb-20"
    height={"660"}
    width={"913"}
    src={RoomOneImage}
    alt="Image of a Hotel Room"
  />
  <div className="room-card-content column-row mb-20">
    <div className="column-9">
      <h3 className="site-title-medium"><a href="#">Standard <br/> Room</a></h3>
      <span>2 adults 1 children</span>
    </div>
    <div className="column-3 card-price">
      <span>from</span>
      <span className="price site-title-small">$59</span>
    </div>
  </div>
</div>
}

export default RoomCard
