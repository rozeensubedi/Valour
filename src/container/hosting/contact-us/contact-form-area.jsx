import React from "react"
import ContactImg from "../../../common/assets/images/hosting/contact-us/contact-us.jpg"

function ContactFormArea() {
  return (
    <div className="contact-form-area">
      <div className="column-row contact-form-wrapper">
        <div className="column column-6">
          <img src={ContactImg} />
        </div>
        <div className="column column-6">
          <div className="form-wrapper ">
            <h6>let's get in touch</h6>
            <h2>Let's work together?</h2>
            <form>
              <div className="column-row">
                <div className="column column-6">
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Name"
                    />
                    <span>Please fill out this field</span>
                  </div>
                </div>
                <div className="column column-6">
                  <div className="form-group">
                    <input
                      type="text"
                      id="email"
                      name="email"
                      placeholder="Email"
                    />
                    <span>Please fill out this field</span>
                  </div>
                </div>
              </div>
              <div className="column-row">
                <div className="column column-6">
                  <div className="form-group">
                    <input
                      type="number"
                      id="phone"
                      name="phone"
                      placeholder="Phone"
                    />
                    <span>Please fill out this field</span>
                  </div>
                </div>
                <div className="column column-6">
                  <div className="form-group">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Subject"
                    />
                    <span>Please fill out this field</span>
                  </div>
                </div>
              </div>

              <div className="column-row">
                <div className="column column-12">
                  <div className="form-group">
                    <textarea placeholder="Message" />
                  </div>
                </div>
              </div>
              <input className="send-message" type="submit" value="Send Message"/>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactFormArea
