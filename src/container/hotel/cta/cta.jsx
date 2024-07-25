import React from 'react'
import CtaStyle from './cta.style'
import { FaCcVisa } from "react-icons/fa6"
import { FaCcPaypal } from "react-icons/fa6"
import { FaCcMastercard } from "react-icons/fa6"
import { FaCcStripe } from "react-icons/fa6"
import CtaImgOne from "../../../common/assets/images/hotel/cta/cta-image-one.webp"

function Cta() {
  return (
    <CtaStyle>
      <div className="site-section site-cta-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <span className="sub-title">BUS STATION NEAR</span>
              <h2 className="site-title site-title-large">
                Best City Position
              </h2>
              <p>
                Suspendisse commodo bibendum purus at hendrerit. Vivamus aliquam
                bibendum fringilla. Praesent cursus felis nunc, quis vulputate
                sapien posuere vitae. Aliquam erat volutpat. Cras egestas porta
                massa eget pulvinar. Cras non enim et dui pharetra hendrerit
                mattis.
              </p>
              <div className="payment-option-info">
                <span className="sub-title">Payment Options</span>
                <ul>
                  <li>
                    <FaCcVisa />
                  </li>
                  <li>
                    <FaCcPaypal />
                  </li>
                  <li>
                    <FaCcMastercard />
                  </li>
                  <li>
                    <FaCcStripe />
                  </li>
                </ul>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="discount-option-info">
                <span>up to</span>
                <h3 className="site-title site-title-large">50%</h3>
                <span>on selected rooms</span>
              </div>
              <div className="cta-section-image">
                <img src={CtaImgOne} alt="Cta image section" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta