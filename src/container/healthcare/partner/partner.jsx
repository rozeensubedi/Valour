import React from "react"
import PartnerStyle from "./partner.style"
import { data } from "../../../common/data/healthcare"

function Partner() {
  const { ourPartners } = data
  return (
    <PartnerStyle>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="column-row">
            {ourPartners.map((image, index) => {
              return (
                <div key={`ourpartners-${index}`} className="column column-3 column-xs-6">
                  <div className="partner-content-image">
                    <img src={image} alt="Partner Image"></img>
                  </div>
                </div>
              )
            })}

          
          </div>
        </div>
      </div>
    </PartnerStyle>
  )
}

export default Partner
