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
                Extend a Helping Hand to Those in Need
                </h2>
                <p className="mb-40">
                Your contribution can make a real difference in the lives of people who are struggling. By donating, you help provide essential resources, education, and support to those who need it most. Every donation, big or small, helps us continue our mission to create positive change.

                </p>
                <div className="donation-contact-info">
                  <span className="donation-icon">
                    <FaPhoneVolume size={20} color="#fff" />
                  </span>
                  <div className="donation-info">
                    <p>Have questions about making a donation?</p>
                    <span className="donation-number">
                      Call us now:
                      <a href="tel:666-888-0000">+123 456 780</a>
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
                    Make a meaningful impact by contributing to our cause. Your donation will help us provide essential services and support to those in need.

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
