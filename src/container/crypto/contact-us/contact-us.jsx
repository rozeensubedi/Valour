import React from "react"
import ContactUsStyle from "./contact-us.style"
import { FaRegAddressCard } from "react-icons/fa"

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section contact-us-section">
        <div className="wrapper">
          <div className="contact-wrapper">
          <div className="column-row mb-50">
            <div className="column column-6 column-md-12 column-sm-12 mb-50">
              <h3 className="site-title site-title-big mb-30">Get In Touch</h3>
              <div className="contact-info-wrapper">
                <div className="contact-info-item mb-20">
                  <div className="column-row">
                    <div className="column column-2">
                      <FaRegAddressCard
                        size={40}
                        color="var(--site-primary-color)"
                      />
                    </div>
                    <div className="column column-10">
                      <span className="contact-info-text">
                        Chevy Chase, Maryland 20815 Wisconsin Ave, Suite 700
                      </span>
                    </div>
                  </div>
                </div>
                <div className="contact-info-item mb-20">
                  <div className="column-row">
                    <div className="column column-2">
                      <FaRegAddressCard
                        size={40}
                        color="var(--site-primary-color)"
                      />
                    </div>
                    <div className="column column-10">
                      <span className="contact-info-text">
                        Chevy Chase, Maryland 20815 Wisconsin Ave, Suite 700
                      </span>
                    </div>
                  </div>
                </div>
                <div className="contact-info-item mb-20">
                  <div className="column-row">
                    <div className="column column-2">
                      <FaRegAddressCard
                        size={40}
                        color="var(--site-primary-color)"
                      />
                    </div>
                    <div className="column column-10">
                      <span className="contact-info-text">
                        Chevy Chase, Maryland 20815 Wisconsin Ave, Suite 700
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-6  column-md-12 column-sm-12 mb-50">
              <div className="contact-us-form">
                <h4 className="site-title site-title-medium mb-30">
                  Let's Get in touch with us
                </h4>
                <form>
                  <div className="form-item">
                    <label htmlFor="name">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Name"
                      />
                    </label>
                  </div>
                  <div className="form-item">
                    <label htmlFor="email">
                      <input
                        type="text"
                        name="email"
                        id="email"
                        placeholder="Email Address"
                      />
                    </label>
                  </div>
                  <div className="form-item mb-30">
                    <label htmlFor="text">
                      <textarea
                        name="Message"
                        id="message"
                        placeholder="Messsage"
                      ></textarea>
                    </label>
                  </div>
                  <input
                    type="submit"
                    value="Send Message"
                    className="button"
                  />
                </form>
              </div>
            </div>
          </div>
          </div>
          <div className="subscribe-to-us">
            <div className="column-row">
              <div className="column column-6 column-sm-12">
                <h3 className="site-title site-title-medium">
                  Subscribe Newsletter
                </h3>
              </div>
              <div className="column column-6 column-sm-12">
                <form className="subscribe-input-wrapper">
                  <div className="column-row">
                    <div className="column column-8 column-sm-12">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="column column-4 column-sm-12">
                      <input
                        type="submit"
                        name="submit"
                        id="submit"
                        value="Subscribe"
                      />
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
