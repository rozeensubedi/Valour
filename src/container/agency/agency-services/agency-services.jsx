import React from "react"
import { AgencyServiceStyleWrapper } from "./agency-services.style"

import ExpandableImage from "./expandable-image"
import ServiceOne from "../../../common/assets/images/agency/expandable/Service-1.jpg"
import ServiceTwo from "../../../common/assets/images/agency/expandable/Service-2.jpg"
import ServiceThree from "../../../common/assets/images/agency/expandable/Service-3.jpg"
import ServiceFour from "../../../common/assets/images/agency/expandable/Service-4.jpg"

const images = [
  { src: ServiceOne, isExpanded: true },
  { src: ServiceTwo },
  { src: ServiceThree },
  { src: ServiceFour }
];

function AgencyServices() {
  return (
    <AgencyServiceStyleWrapper>
      <div id="agency-services" className="agency-services-section">
        <div className="agency-services-wrapper">
          <div className="column-row">
            <div className="column column-6">
              <span className="semi-title">AGENCY SERVICES</span>
              <h2 className="agency-services-title">
                Our Strategy & Patented Technology Serve As Our Driving Force.
              </h2>
            </div>
            <div className="column column-6 content-wrapper">
              <div className="agency-services-content">
                Nibh praesent tristique magna sit. Aliquam etiam erat velit
                scelerisque in dictum. Justo donec enim diam vulputate. Leo
                integer malesuada nunc vel.
                <div className="agency-service-widget-container"></div>
              </div>
            </div>
          </div>
          <div className="column-row">
           {images.map((image, index) => (
              <ExpandableImage
                key={index}
                image={image.src}
                isExpanded={image.isExpanded}
              />
            ))}
          </div>
        </div>
      </div>
    </AgencyServiceStyleWrapper>
  )
}

export default AgencyServices
