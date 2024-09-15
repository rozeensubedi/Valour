import React, { useRef, useEffect, useState } from "react"
import CountUp from "react-countup"

function CounterItem({ number, suffix, text }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // Store the current ref value in a local variable
    const currentRef = ref.current

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (currentRef) {
      observer.observe(currentRef)
    }

    // Cleanup function using the stored reference
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return (
    <div className="column column-3 column-sm-6 column-xs-12" ref={ref}>
      <h2 className="box-number">
        <span>
          <CountUp end={number} start={isVisible ? 0 : null} />
        </span>{" "}
        <span className="plus">{suffix}</span>
      </h2>
      <span className="box-text">{text}</span>
    </div>
  )
}

export default CounterItem
