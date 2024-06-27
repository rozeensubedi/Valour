import React from "react"
import CountUp from 'react-countup';

function CounterItem() {
  return (
    <div className="counter-item">
      <h2 className="box-number">
        <span><CountUp end={69} />
        </span> <span className="plus">k+</span>
      </h2>
      <span className="box-text">Satisfied Patients</span>
    </div>
  )
}

export default CounterItem
