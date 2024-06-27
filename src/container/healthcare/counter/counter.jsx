import React from "react"
import CounterItem from "./counter-item"
import CounterItemStyleWrapper from "./counter.style"

function Counter() {
  return (
    <CounterItemStyleWrapper>
      <div className="wrapper">
      <div className="counter-wrapper">
        <div className="counter-lists">
         <CounterItem/>
         <div className="divider"></div>
         <CounterItem/>
         <div className="divider"></div>

         <CounterItem/>
         <div className="divider"></div>

         <CounterItem/>
        </div>
      </div>
    </div>
    </CounterItemStyleWrapper>
  )
}

export default Counter
