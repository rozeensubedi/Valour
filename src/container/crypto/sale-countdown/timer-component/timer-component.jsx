import React from "react"
import TimerComponentStyle from "./timer-component.style"

function TimerComponent({ number, timeType }) {
  return (
    <TimerComponentStyle className="timer-day">
      <div className="number-area">
        <span className="number">{number}</span>{" "}
        <span className="time">{timeType}</span>
      </div>
    </TimerComponentStyle>
  )
}

export default TimerComponent
