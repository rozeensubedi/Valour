import React from "react"
import CountUp from 'react-countup';

function CounterItem({number, suffix, text}) {
  return (
    <div className="counter-item">
      <h2 className="box-number">
        <span><CountUp end={number} />
        </span> <span className="plus">{suffix}</span>
      </h2>
      <span className="box-text">{text}</span>
    </div>
  )
}

export default CounterItem
