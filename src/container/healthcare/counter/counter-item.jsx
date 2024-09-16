import React from "react"
import CountUp from "react-countup"
import VisibilitySensor from 'react-visibility-sensor';

function CounterItem({ number, suffix, text }) {
  return (
    <div className="column column-3 column-sm-6 column-xs-12">
      <h2 className="box-number">
        <span>
          <CountUp end={number}>
            {({ countUpRef, start }) => (
              <VisibilitySensor onChange={start} delayedCall>
                <span ref={countUpRef} />
              </VisibilitySensor>
            )}
          </CountUp>
        </span>{" "}
        <span className="plus">{suffix}</span>
      </h2>
      <span className="box-text">{text}</span>
    </div>
  )
}

export default CounterItem
