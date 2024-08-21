import React from "react"
import CounterStyle from "./counter.style"

function Counter({ counter }) {
  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            {counter &&
              counter.map(({ number, text, icon }, index) => {
                return (
                  <article
                    key={`${text}-${index}`}
                    className="column column-3 column-sm-6 column-xs-12 mb-sm-40"
                  >
                    {" "}
                    <div className="counter-items-list">
                      {icon}
                      <h3 className="site-title site-title-large">{number}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      </div>
    </CounterStyle>
  )
}

export default Counter
