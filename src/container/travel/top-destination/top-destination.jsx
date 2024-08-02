import React from "react"
import DestinationStyle from "./top-destination.style"
import { TiLocationArrow } from "react-icons/ti"
import DestinationImgOne from "../../../common/assets/images/travel/destination/destination-image-one.webp"
import DestinationImgTwo from "../../../common/assets/images/travel/destination/destination-image-two.webp"
import DestinationImgThree from "../../../common/assets/images/travel/destination/destination-image-three.webp"

function Destination() {
  return (
    <DestinationStyle>
      <div className="site-section site-top-destination">
        <div className="wrapper">
          <header className="text-center mb-40">
            <span className="sub-title">Get to know us</span>
            <h2 className="site-title site-title-big">Top Destination</h2>
          </header>
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="top-destination-content">
                <div className="top-destination-image">
                  <img src={DestinationImgOne} alt="" />
                </div>
                <div className="top-destination-details">
                  <div className="destination-title-price">
                    <h3 className="site-title site-title-medium">
                      Rome, Italty
                    </h3>
                    <span className="site-title site-title-medium">$0</span>
                  </div>
                  <div className="destination-trip-time">
                    <TiLocationArrow />
                    96 days Trip
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="top-destination-content">
                <div className="top-destination-image">
                  <img src={DestinationImgTwo} alt="" />
                </div>
                <div className="top-destination-details">
                  <div className="destination-title-price">
                    <h3 className="site-title site-title-medium">
                      Rome, Italty
                    </h3>
                    <span className="site-title site-title-medium">$0</span>
                  </div>
                  <div className="destination-trip-time">
                    <TiLocationArrow />
                    96 days Trip
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12">
              <div className="top-destination-content">
                <div className="top-destination-image">
                  <img src={DestinationImgThree} alt="" />
                </div>
                <div className="top-destination-details">
                  <div className="destination-title-price">
                    <h3 className="site-title site-title-medium">
                      Rome, Italty
                    </h3>
                    <span className="site-title site-title-medium">$0</span>
                  </div>
                  <div className="destination-trip-time">
                    <TiLocationArrow />
                    96 days Trip
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DestinationStyle>
  )
}

export default Destination
