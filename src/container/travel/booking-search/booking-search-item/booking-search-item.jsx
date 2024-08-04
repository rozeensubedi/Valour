import React from "react"
import BookingSearchItemStyle from "./booking-search-item.style"

function BookingSearchItem({ title, icon, children }) {
  return (
    <BookingSearchItemStyle className="booking-search-items">
      <h3 className="site-title site-title-medium">{title}</h3>
      <span className="booking-icons">{icon}</span>
      {children}
    </BookingSearchItemStyle>
  )
}

export default BookingSearchItem
