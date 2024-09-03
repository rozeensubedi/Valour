import React from "react"
import ContactUsStyle from "./contact-us.style"
import { FaLocationDot } from "react-icons/fa6"
import ContactImg from "../../../common/assets/images/portfolio/contact/contact-image.webp"

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-large">Contact me</h2>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-50">
              <div className="form-group">
                <label htmlFor="fullname">
                  <input
                    type="text"
                    name="fullname"
                    id="fullname"
                    placeholder="Full Name"
                  />
                </label>
              </div>
              <div className="column-row">
                <div className="form-group column column-6 column-xs-12">
                  <label htmlFor="email">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Enter Your Email"
                    />
                  </label>
                </div>
                <div className="form-group column column-6 column-xs-12">
                  <label htmlFor="subject">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      placeholder="Subject"
                    />
                  </label>
                </div>
              </div>
              <div className="form-group mb-10">
                <label htmlFor="message">
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Tell Us About Project"
                  ></textarea>
                </label>
              </div>
              <input
                className="button button-big button-rounded-small"
                type="submit"
                value="Send Message"
              />
            </div>
            <div className="column column-6 column-sm-12">
              <div className="contact-section-image">
                <img src={ContactImg} alt="Contact image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
