import React from "react"
import ContactUsStyle from "./contact-us.style"
import InputImagePortrait from "../../../../src/common/assets/images/placeholder-portrait.webp"

function ContactUs() {
  return (
    <ContactUsStyle id="contact">
      <div className="site-section site-contact-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <h2 className="site-title site-title-large">Contact me</h2>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-50">
              <div className="form-group">
                <label htmlFor="fullname" hidden>
                  {" "}
                  Name
                </label>
                <input
                  type="text"
                  name="fullname"
                  id="fullname"
                  placeholder="Full Name"
                  aria-required="true"
                />
              </div>
              <div className="column-row">
                <div className="form-group column column-6 column-xs-12">
                  <label htmlFor="email" hidden>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter Your Email"
                    aria-required="true"
                  />
                </div>
                <div className="form-group column column-6 column-xs-12">
                  <label htmlFor="subject" hidden>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    placeholder="Subject"
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="form-group mb-10">
                <label htmlFor="message" hidden>
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  placeholder="Tell Us About Project"
                  aria-required="true"
                ></textarea>
              </div>
              <input
                className="button button-big button-rounded-small"
                type="submit"
                value="Send Message"
              />
            </div>
            <div className="column column-6 column-sm-12">
              <div className="contact-section-image">
                <img src={InputImagePortrait} alt="Contact Placeholder" loading="lazy"/>
              </div>
            </div>
          </div>  
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
