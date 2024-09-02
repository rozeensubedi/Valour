import React from 'react'
import CounterStyle from './counter.style'

function Counter() {
  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-3 column-sm-6 mb sm-30">
              <div className="counter-section-content">
                <div className="counter-number">14</div>
                <div className="counter-title">
                  Years of <br></br>Experience
                </div>
              </div>
            </div>
            <div className="column column-3 column-sm-6 mb sm-30">
              <div className="counter-section-content">
                <div className="counter-number">50+</div>
                <div className="counter-title">
                  Project <br></br>Completed
                </div>
              </div>
            </div>
            <div className="column column-3 column-sm-6 mb sm-30">
              <div className="counter-section-content">
                <div className="counter-number">1.5K</div>
                <div className="counter-title">
                  Happy <br></br>Clients
                </div>
              </div>
            </div>
            <div className="column column-3 column-sm-6 mb sm-30">
              <div className="counter-section-content">
                <div className="counter-number">14</div>
                <div className="counter-title">
                  Years of <br></br>Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CounterStyle>
  )
}

export default Counter