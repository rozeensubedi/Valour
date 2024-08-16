import React from "react"
import OurServiceStyle from "./our-service.style"
import ServiceImgOne from "../../../common/assets/images/charity/services/service-image-one.webp"
import ServiceImgTwo from "../../../common/assets/images/charity/services/service-image-two.webp"
import ServiceImgThree from "../../../common/assets/images/charity/services/service-image-three.webp"
import ServiceImgFour from "../../../common/assets/images/charity/services/service-image-four.webp"
import ServiceImgFive from "../../../common/assets/images/charity/services/service-image-five.webp"
import ServiceImgSix from "../../../common/assets/images/charity/services/service-image-six.webp"
import { FiArrowRightCircle } from "react-icons/fi"
import { FaHandHoldingUsd } from "react-icons/fa"

function OurService() {
  return (
    <OurServiceStyle>
      <div className="site-section site-service-section">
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
            <div className="column column-4 column-sm-6 column-xs-12 mb-30">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgOne} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Fund Poor Raised
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-30">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgTwo} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Money This Treatment
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-30">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgThree} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Fund Hand Children
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgFour} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Inspire Help Raised
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgFive} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Child Education Raised
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="service-section-content">
                <div className="service-content-image">
                  <img src={ServiceImgSix} alt="Service image" />
                </div>
                <div className="service-content-detail">
                  <h3 className="site-title site-title-medium">
                    Child Education Raised
                  </h3>
                  <p>
                    With schools closed in NSW and Victoria, and childcare
                    restricted to authorized workers in places.
                  </p>
                  <a className="service-button" href="">
                    <FiArrowRightCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </OurServiceStyle>
  )
}

export default OurService
