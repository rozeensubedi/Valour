import React, { useState, useEffect } from "react"
import CountUp from "react-countup"
import { useInView } from "react-intersection-observer"

function CounterItem({ number, suffix, text }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 })
  const [startCounting, setStartCounting] = useState(false)

  useEffect(() => {
    if (inView) {
      setStartCounting(true)
    } else {
      setStartCounting(false)
    }
  }, [inView])

  return (
    <div className="column column-3 column-sm-6 column-xs-12" ref={ref}>
      <h2 className="box-number">
        <span>
          <CountUp
            end={number}
            start={startCounting ? 0 : undefined}
            duration={2.5}
          >
            {({ countUpRef }) => <span ref={countUpRef} />}
          </CountUp>
        </span>{" "}
        <span className="plus">{suffix}</span>
      </h2>
      <span className="box-text">{text}</span>
    </div>
  )
}

export default CounterItem
