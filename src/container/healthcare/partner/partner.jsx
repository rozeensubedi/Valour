import React from "react"
import PartnerStyle from "./partner.style"
import PartnerImgOne from "../../../common/assets/images/healthcare/partner/partner-img-one.png"
import PartnerImgTwo from "../../../common/assets/images/healthcare/partner/partner-img-two.png"
import PartnerImgThree from "../../../common/assets/images/healthcare/partner/partner-img-three.png"
import PartnerImgFour from "../../../common/assets/images/healthcare/partner/partner-img-four.png"
import PartnerImgFive from "../../../common/assets/images/healthcare/partner/partner-img-five.png"

function Partner() {
  return (
    <PartnerStyle>
      <div className="site-section site-partner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgOne} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgTwo} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgThree} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgFour} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgFive} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgFour} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgOne} alt="Partner Image"></img>
              </div>
            </div>
            <div className="column column-3">
              <div className="partner-content-image">
                <img src={PartnerImgTwo} alt="Partner Image"></img>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PartnerStyle>
  )
}

export default Partner
