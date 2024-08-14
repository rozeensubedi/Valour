import React from "react"
import CounterStyle from "./counter.style"
import { GiPeaceDove } from "react-icons/gi"
import { RiRefund2Fill } from "react-icons/ri"
import { FaChildren } from "react-icons/fa6"
import { MdVolunteerActivism } from "react-icons/md"

function Counter() {
  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <div className="counter-items-list">
                <GiPeaceDove
                  size={50}
                  color="var(--site-secondary-color)"
                />
                <h3 className="site-title site-title-large">30M</h3>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <div className="counter-items-list">
                <RiRefund2Fill
                  size={50}
                  color="var(--site-secondary-color)"
                />
                <h3 className="site-title site-title-large">30M</h3>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <div className="counter-items-list">
                <FaChildren
                  size={50}
                  color="var(--site-secondary-color)"
                />
                <h3 className="site-title site-title-large">30M</h3>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <div className="counter-items-list">
                <MdVolunteerActivism
                  size={50}
                  color="var(--site-secondary-color)"
                />
                <h3 className="site-title site-title-large">30M</h3>
                <p>Number of supporters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CounterStyle>
  )
}

export default Counter
