import React from "react"
import CounterItemTimeStyle from "./counter-time-item.style"

function CounterItemTime({ numberone, numbertwo, title }) {
  return (
    <CounterItemTimeStyle className="counter-time-item">
      <div className="counter-number">
        <span className="counter-number-items">{numberone}</span>
        <span className="counter-number-items">{numbertwo}</span>
      </div>
      <span className="counter-title">{title}</span>
    </CounterItemTimeStyle>
  )
}

export default CounterItemTime
