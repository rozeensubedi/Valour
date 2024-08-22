import React from "react"
import ContactUsStyle from "./contact-us.style"
import { FaLocationDot } from "react-icons/fa6";

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="semi-title">Contact</div>
          <h3 className="site-title site-title-big">Get In Touch</h3>
          <p>
            Please complete the form below to get in touch with me, or call
            between 9:00 a.m. and 8:00 p.m. ET, Monday through Friday.
          </p>
          <div className="column-row">
            <div className="column column-6">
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
              <div className="form-group">
                <label htmlFor="email">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter Your Email"
                  />
                </label>
              </div>
              <div className="form-group">
                <label htmlFor="subject">
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    placeholder="Subject"
                  />
                </label>
              </div>
              <div className="form-group mb-10">
                <label htmlFor="message">
                  <textarea name="message" id="message"></textarea>
                </label>
              </div>
              <input
                className="button button-big button-rounded-small"
                type="submit"
                value="Send Message"
              />
            </div>
            <div className="column column-6">
              <div className="contact-info">
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
                <div className="info-group">
                  <div className="placeholder">
                  <FaLocationDot size={18}/>

                    <span>Location: </span></div>
                  <span className="value">Ave 11, New York, USA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
