import React from "react"
import InfoBriefStyle from "./info-brief.style"
import { GiPeaceDove } from "react-icons/gi";
import { RiRefund2Fill } from "react-icons/ri";
import { FaChildren } from "react-icons/fa6";
import { MdVolunteerActivism } from "react-icons/md";

function InfoBrief() {
  return (
    <InfoBriefStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-3 column-sm-12">
              <div className="info-brief-item">
              <GiPeaceDove size={50} color="var(--site-secondary-color)" className="mb-10"/>

                <h4 className="site-title site-title-big">30M</h4>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3  column-sm-12">
              <div className="info-brief-item">
              <RiRefund2Fill  size={50} color="var(--site-secondary-color)" className="mb-10"/>
              <h4 className="site-title site-title-big">30M</h4>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3 column-sm-12">
              <div className="info-brief-item">
              <FaChildren  size={50} color="var(--site-secondary-color)" className="mb-10"/>
              <h4 className="site-title site-title-big">30M</h4>
                <p>Number of supporters</p>
              </div>
            </div>
            <div className="column column-3 column-sm-12">
              <div className="info-brief-item">
              <MdVolunteerActivism  size={50} color="var(--site-secondary-color)" className="mb-10"/>
              <h4 className="site-title site-title-big">30M</h4>
                <p>Number of supporters</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </InfoBriefStyle>
  )
}

export default InfoBrief
