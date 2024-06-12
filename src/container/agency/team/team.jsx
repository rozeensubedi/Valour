import React, { useState } from "react"
import { TeamStyle } from "./team.style"

import ExpandableImage from "./expandable-image"
import ServiceOne from "../../../common/assets/images/agency/expandable/Service-1.jpg"
import ServiceTwo from "../../../common/assets/images/agency/expandable/Service-2.jpg"
import ServiceThree from "../../../common/assets/images/agency/expandable/Service-3.jpg"
import ServiceFour from "../../../common/assets/images/agency/expandable/Service-4.jpg"
function Team() {
  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-6 column-sm-12">
              <span className="sub-title">OUR BEST TEAM</span>
              <h2 className="site-title site-title-big">
                Our Awesome Creative Best Team Members
              </h2>
            </div>
            <div className="column column-6 column-sm-12">
              <p>
                Senectus egestas dui penatibus fames euismod tincidunt laoreet
                magnis molestie montes Suscipit imperdiet cras, eros magna netus
                rutrum taciti. Adipiscing nostra. Tellus mattis hac mattis
                condimentum torquent metus. Adipiscing auctor nisi mattis augue
                congue montes lorem habitasse augue arcu tortor.
              </p>
              <span className="icon-shape"></span>
            </div>
          </div>
          <div className="column-row">
            <ExpandableImage image={ServiceOne} isExpanded={true} />

            <ExpandableImage image={ServiceTwo} />
            <ExpandableImage image={ServiceThree} />
            <ExpandableImage image={ServiceFour} />
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
