import React from "react"
import CounterItem from "./counter-item"
import CounterItemStyleWrapper from "./counter.style"

function Counter({counterContent}) {

  return (
    <CounterItemStyleWrapper>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="counter-wrapper">
            <div className="column-row">
              {counterContent && counterContent.map(({ number, suffix, text }, index) => {
                return (
                  <>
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
