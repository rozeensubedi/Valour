import React from "react"
import CounterItem from "./counter-item"
import CounterItemStyleWrapper from "./counter.style"
import { data } from "../../../common/data/healthcare"

function Counter() {
  const { counterContent } = data

  return (
    <CounterItemStyleWrapper>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="counter-wrapper">
            <div className="counter-lists">
              {counterContent.map(({ number, suffix, text }, index) => {
                return (
                  <>
                   {index > 0 && <div className="divider"></div>}
                    <CounterItem 
                    key={`counterContentItem${index}`}
                    number={number}
                    suffix={suffix}
                    text={text}
                    />
                  </>
                )
              })}
            
            </div>
          </div>
        </div>
      </div>
    </CounterItemStyleWrapper>
  )
}

export default Counter
