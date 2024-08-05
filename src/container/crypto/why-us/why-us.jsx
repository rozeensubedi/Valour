import React from "react"
import WhyUsStyle from "./why-us.style"
import WhyUsContainer1 from "../../../common/assets/images/crypto/why-us/why-us-container-1.jpg"
import { FiSun } from "react-icons/fi"
import { MdDeck } from "react-icons/md"
import { GiTargetPoster } from "react-icons/gi";

function WhyUs() {
  return (
    <WhyUsStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big mb-40">Why Choose Delft?</h3>
          <div className="why-us-containers ">
            <div className="column-row ">
              <div className="column column-6 column-md-12 column-sm-12 mb-30">
                <div className="why-us-details-1">
                  <h4 className="site-title site-title-medium mb-20">Low Fees & High Profits</h4>
                  <p>
                    Unlock your financial potential with our platform's low fees
                    and high-profit opportunities. Experience the power of
                    maximizing returns while minimizing costs.
                  </p>
                  <img
                    src={WhyUsContainer1}
                    alt="Guy viewing his crypto assets"
                  />
                </div>
              </div>

              <div className="column column-3 column-md-12 column-sm-12 mb-30">
                <div className=" why-us-details-2">
                  <div className="icon mb-10">
                    <FiSun size={50} color="#FFBF31"/>
                  </div>
                  <h4 className="site-title site-title-medium">Exposure</h4>
                  <p>
                    Diversify your portfolio effortlessly with our platform's
                    extensive exposure options.
                  </p>
                </div>
              </div>

              <div className="column column-3 column-md-12 column-sm-12">
                <div className="why-us-details-2 ">
                  <div className="icon">
                    <MdDeck size={50}/>
                  </div>
                  <h4 className="site-title site-title-medium">Token Distribution</h4>
                  <p>
                    Enable fair access and equal opportunity with our
                    transparent token distribution.
                  </p>
                </div>
              </div>
            </div>



            <div className="why-us-details-3">
                    <div className="why-us-details-container">
                    <div className="column-row">
                      <div className="column column-9">
                            <h4 className="site-title site-title-medium mb-10">World Class Security System</h4>
                            <p>
                              Safeguard your assets with our world-class security system,
                              employing cutting-edge technology and robust protocols. Rest
                              easy knowing your investments are protected by
                              industry-leading measures, providing peace of mind for all
                              users.
                            </p>
                      </div>
                      <div className="column column-3">
                        <div className="why-us-details-3-icon">
                        <GiTargetPoster size={100}/>
                        </div>
                      </div>
                    </div>
                    </div>
                  </div>
          </div>
        </div>
      </div>
    </WhyUsStyle>
  )
}

export default WhyUs



{/* <div className="why-us-details-3">
                    <div className="why-us-details-container">
                    <div className="column-row">
                      <div className="column column-8">
                            <h4>World Class Security System</h4>
                            <p>
                              Safeguard your assets with our world-class security system,
                              employing cutting-edge technology and robust protocols. Rest
                              easy knowing your investments are protected by
                              industry-leading measures, providing peace of mind for all
                              users.
                            </p>
                      </div>
                      <div className="column column-4">
                        <div className="why-us-details-3-icon">
                        <GiTargetPoster />
                        </div>
                      </div>
                    </div>
                    </div>
                  </div> */}
