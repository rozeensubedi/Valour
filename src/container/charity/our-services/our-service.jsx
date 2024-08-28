import React from "react"
import OurServiceStyle from "./our-service.style"

import ServiceItem from "./service-item/service-item"

function OurService({ services }) {
  return (
    <OurServiceStyle>
      <div className="site-section site-service-section" aria-labelledby="service-section-title">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <header className="section-header">
              <span className="sub-title">OUR BEST SERVICE</span>
              <h2 className="site-title site-title-big">
              We Provide Lifesaving Support to Those in Need
              </h2>
              </header>
            </div>
            <div className="column column-6 column-sm-12 mb-sm-50">
              <div className="section-subtitle">
                Sit vel cursus interdum. Quam hac. Hymenaeos, sagittis nonummy
                ridiculus et. Netus nisi facilisis luctus inceptos inceptos sit
                sociosqu inceptos semper, morbi suscipit erat at velit tempus
                enim Risus. Sagittis tristique viverra accumsan mi nonummy.
                Aliquam. Vitae pellentesque primis nulla blandit risus dui id
                egestas. Potenti, laoreet faucibus litora fermentum.
              </div>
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
