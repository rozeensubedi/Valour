import React from "react"
import ClientTwo from "../../../common/assets/images/agency/clients/02.png"
import ClientThree from "../../../common/assets/images/agency/clients/03.png"
import ClientFour from "../../../common/assets/images/agency/clients/04.png"
import { ClientWrapper } from "./client.style"

function Clients({ clients }) {
  return (
    <ClientWrapper>
      <div id="our-clients" className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-12 mb-50">
              <span className="sub-title">Our Client</span>
              <h3 className="site-title site-title-big">
                Modern Experience With Brands
              </h3>
            </div>
            <div className="column column-8 column-sm-12">
              <div className="column-row column-row-small">
                {clients.map((client, idx) => {
                  return (
                    <div key={idx} className="column column-3 column-xs-6 mb-10">
                      <img className="tt" src={client.img} alt="our Client" />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ClientWrapper>
  )
}

export default Clients
