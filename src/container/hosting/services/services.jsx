import React from "react"
import HostingServicesStyle from "./services.style"
import ServiceCard from "./service-card"
import { Link } from "@reach/router"

function Services({ ourServices }) {
  return (
    <HostingServicesStyle>
      <Link to="/page">Go to about</Link>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-7 column-sm-12">
              <h2 className="site-title site-title-big">
                Checkout All of Best Services that We Provide for You
              </h2>
            </div>
          </div>
          <div className="column-row">
            {ourServices.map(({title, image, content}, index) => {
              return (
                <ServiceCard
                key={`ourServices${index}`}
                  classes="column column-4 column-sm-12 mb-30"
                  title={title}
                  img={image}
                  paragraphContent={content}
                  footerTitle="Starting at:"
                  footerTitleSpan="$20.00/mo"
                  buttonLink="#"
                />
              )
            })}
            
          </div>
        </div>
      </div>
    </HostingServicesStyle>
  )
}

export default Services
