import React from "react"
import { ServiceStyle } from "./service.style"
import { IoIosArrowRoundForward } from "react-icons/io"

function Service({services}) {
  return (
    <ServiceStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12 mb-50">
              <h2 className="site-title site-title-big">Our Services</h2>
              <p>
                Focused on results we seek to raise the level of our customers.
              </p>
            </div>
          </div>
          <div className="column-row">
            {services.map(({title, content}, index)=>{
              return <div key={`services${title}-index`} className="column column-4 column-md-6 column-sm-6 column-xs-12 mb-30">
              <div className="service-section-detail text-center">
                <h3 className="site-title site-title-medium">{title}</h3>
                <p>
                  {content}
                </p>
                <div className="icons-button">
                  <IoIosArrowRoundForward size={30} aria-label={`Navigate to ${title}`}/>
                </div>
              </div>
            </div>
            })}
           
          </div>
        </div>
      </div>
    </ServiceStyle>
  )
}

export default Service
