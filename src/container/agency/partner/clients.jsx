import React, { useEffect } from "react"
import ClientOne from "../../../common/assets/images/agency/clients/01.png"
import ClientTwo from "../../../common/assets/images/agency/clients/02.png"
import ClientThree from "../../../common/assets/images/agency/clients/03.png"
import ClientFour from "../../../common/assets/images/agency/clients/04.png"

import Splitting from "splitting"
import "splitting/dist/splitting.css"
import "splitting/dist/splitting-cells.css"
import { ClientWrapper } from "./client.style"

function Clients() {
  useEffect(() => {
    setTimeout(() => {
      Splitting()
    }, 3000)
  }, [])

  return (
    <ClientWrapper>
      <div id="our-clients" className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4">
              <span className="sub-title">Our Client</span>
              <h3 className="site-title site-title-big">
                We Build Modern Experience With Brands
              </h3>
              {/* <p>
                Empowering partnerships and fostering teamwork to achieve
                unparalleled excellence. Our dedicated approach and shared
                vision create a synergy that fuels innovation and drives
                sustainable success for all.
              </p> */}
            </div>
            <div className="column column-8">
              {/* <div className="client-right-content">
                <div className="first-row">
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                </div>
                <div className="second-row">
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                  <div className="client-items">
                    <img src={ClientOne} alt="Hello" />
                  </div>
                </div>
              </div> */}
              <div className="column-row column-row-small">
                <div className="column column-3 mb-10">
                  <img className="tt" src={ClientOne} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientTwo} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientThree} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientFour} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientFour} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientFour} alt="Hello" />
                </div>
                <div className="column column-3  mb-10">
                  <img src={ClientFour} alt="Hello" />
                </div>
                <div className="column column-3 mb-10">
                  <img src={ClientFour} alt="Hello" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientWrapper>
  )
}

export default Clients
