import React from "react"
import DonateNowStyle from "./donate-now.style"
import { FaHeart } from "react-icons/fa"
import { FaPhoneVolume } from "react-icons/fa6"

function DonateNow() {
  return (
    <DonateNowStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <div className="start-donation-content">
                <div className="semi-title mb-20">
                  <span>
                    <FaHeart size={16} color="#ED4B4B" />
                  </span>
                  <span>Donate Now</span>
                </div>
                <h3 className="site-title site-title-big mb-20">
                  Give a helping hand for a needy people.
                </h3>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur in lacus non lorem vestibulum tincidunt. Praesent efficitur, justo non facilisis interdum, enim velit cursus leo, nec sodales enim augue eget eros. Fusce sed neque sed justo interdum convallis. Sed et nisl non odio suscipit fermentum.

                </p>
                <div className="contact-info">
                  <div className="icon-wrapper">
                    <FaPhoneVolume size={20} color="#fff" />
                  </div>

                  <p>
                    Have any question about donation? <br />
                    <span> Call us now: </span>
                    <a href="tel:666-888-0000">666-888 0000</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="start-donation-form-relative">
                <div className="start-donation-form">
                  <div className="form-header">
                    <h4 className="site-title site-title-medium">
                      Start donating now
                    </h4>
                  </div>
                  <div className="form-content">
                    <p>
                      {" "}
                      Lorem ipsum dolor sit amet, conse ctetur adipisicing elit
                      sed do eiusm od tempor ut labore.{" "}
                    </p>
                    <form>
                      <div className="form-group mb-20">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="form-group mb-20">
                        <input
                          type="text"
                          name="value"
                          id="value"
                          placeholder="Enter Value"
                        />
                      </div>

                      <div className="form-group mb-20">
                        <ul className="predefined-amount">
                          <li>
                            <a href="#">$10</a>
                          </li>
                          <li>
                            <a href="#">$10</a>
                          </li>
                          <li>
                            <a href="#">$10</a>
                          </li>
                        </ul>
                      </div>
                      <div className="form-group">
                      <input type="submit" value="Donate Now" className="button"/>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DonateNowStyle>
  )
}

export default DonateNow
