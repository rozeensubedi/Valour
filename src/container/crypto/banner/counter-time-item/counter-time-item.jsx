import React from 'react'
import CounterItemTimeStyle from './counter-time-item.style'

function CounterItemTime({number, title}) {
  return (
    <CounterItemTimeStyle className="counter-time-item">
    <span className="counter-number">{number}</span>
    <span className="counter-title">{title}</span>
  </CounterItemTimeStyle>
  )
}

export default CounterItemTime