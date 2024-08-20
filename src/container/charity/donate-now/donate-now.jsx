import React from "react"
import DonateNowStyle from "./donate-now.style"
import { FaPhoneVolume } from "react-icons/fa6"

function DonateNow() {
  return (
    <DonateNowStyle>
      <div className="site-section site-donate-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-40">
              <div className="donate-content-left">
                <span className="sub-title">Donate Now</span>
                <h2 className="site-title site-title-big mb-30">
                  Give a helping hand for a needy people.
                </h2>
                <p className="mb-40">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Curabitur in lacus non lorem vestibulum tincidunt. Praesent
                  efficitur, justo non facilisis interdum, enim velit cursus
                  leo, nec sodales enim augue eget eros. Fusce sed neque sed
                  justo interdum convallis. Sed et nisl non odio suscipit
                  fermentum.
                </p>
                <div className="donation-contact-info">
                  <span className="donation-icon">
                    <FaPhoneVolume size={20} color="#fff" />
                  </span>
                  <div className="donation-info">
                    <p>Have any question about donation?</p>
                    <span className="donation-number">
                      Call us now:
                      <a href="tel:666-888-0000">666-888 0000</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="donate-content-right">
                <div className="donate-content-form">
                  <div className="donate-form-header">
                    <h3 className="site-title site-title-medium">
                      Start donating now
                    </h3>
                  </div>
                  <div className="donate-form-content">
                    <p>
                      Lorem ipsum dolor sit amet, conse ctetur adipisicing elit
                      sed do eiusm od tempor ut labore.
                    </p>
                    <form>
                      <div className="form-group mb-30">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Your Name"
                          aria-label="Your Name"
                          required
                        />
                      </div>
                      <div className="form-group mb-30">
                        <input
                          type="text"
                          name="value"
                          id="value"
                          placeholder="Enter Value"
                          aria-label="Enter Donation Amount"
                          required
                        />
                      </div>
                      <div className="form-group mb-30">
                        <ul className="form-donation-amount">
                        {['$10', '$30', '$60'].map((amount, index) => (
                            <li key={index}>
                              <button type="button" aria-label={`Donate ${amount}`}>{amount}</button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="form-group">
                        <input
                          type="submit"
                          value="Donate Now"
                          className="button"
                        />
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
