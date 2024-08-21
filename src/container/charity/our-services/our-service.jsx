import React from "react"
import OurServiceStyle from "./our-service.style"

import ServiceItem from "./service-item/service-item"

function OurService({ services }) {
  return (
    <OurServiceStyle>
      <div className="site-section site-service-section" aria-labelledby="service-section-title">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <span className="sub-title">OUR BEST SERVICE</span>
              <h2 className="site-title site-title-big">
                We Help Poor This Lifes Service Now
              </h2>
            </div>
            <div className="column column-6 column-sm-12 mb-sm-30">
              <p>
                Sit vel cursus interdum. Quam hac. Hymenaeos, sagittis nonummy
                ridiculus et. Netus nisi facilisis luctus inceptos inceptos sit
                sociosqu inceptos semper, morbi suscipit erat at velit tempus
                enim Risus. Sagittis tristique viverra accumsan mi nonummy.
                Aliquam. Vitae pellentesque, primis nulla blandit risus dui id
                egestas. Potenti, laoreet faucibus litora fermentum.
              </p>
            </div>
          </div>
          <div className="column-row">
            {services &&
              services.map(({ image, title, description, link }, index) => {
                return (
                  <div
                    key={`${title}- ${index}`}
                    className="column column-4 column-sm-6 column-xs-12 mb-30"
                  >
                    <ServiceItem
                      image={image}
                      title={title}
                      description={description}
                      link={link}
                    />
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </OurServiceStyle>
  )
}

export default OurService
