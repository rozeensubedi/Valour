import React, { useEffect } from "react"
import ClientOne from "../../../common/assets/images/01.png"
import ClientTwo from "../../../common/assets/images/02.png"
import ClientThree from "../../../common/assets/images/03.png"
import ClientFour from "../../../common/assets/images/04.png"

import Splitting from "splitting"
import "splitting/dist/splitting.css"
import "splitting/dist/splitting-cells.css"
import { ClientWrapper } from "./client.style"

function Clients() {
  useEffect(() => {
   setTimeout(() => {
    Splitting()
   }, 3000);
  }, [])

  return (
   <ClientWrapper>
     <div id="our-clients">
      <span>BEST FEATURES</span>
      <h2>Our Clients</h2>
      <p>
        Our area of practice is quite wide: design, graphics, branding,
        development.
      </p>
      <div className="clients-container">
        <div className="client-card">
          <img src={ClientOne} alt="Hello"/>
        </div>
        <div className="client-card">
          <img src={ClientTwo} alt="Hello"/>
        </div>
        <div className="client-card">
          <img src={ClientThree} alt="Hello"/>
        </div>
        <div className="client-card">
          <img src={ClientFour} alt="Hello"/>
        </div>
      </div>
    </div>
   </ClientWrapper>
  )
}

export default Clients
