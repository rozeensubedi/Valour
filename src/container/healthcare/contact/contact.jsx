import React from "react"
import ContactUsStyle from "./contact.style"
import ContactImg from "../../../common/assets/images/healthcare/contact/contact-img.jpg"

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-sm-12">
              <div className="contact-left-content">
                <span className="sub-title">Book With Us Now</span>
                <h2 className="site-title site-title-big">
                  Get an Appointment
                </h2>
                <p>Molestiae non recusandae itaque earum rerum sarien.</p>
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
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                        <select
                          id="cars"
                          name="cars"
                          placeholder="Choose Your Department"
                        >
                          <option value="Choose Your Department">
                            Choose Your Department
                          </option>
                          <option value="saab">Saab</option>
                          <option value="fiat">Fiat</option>
                          <option value="audi">Audi</option>
                        </select>
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                        <select
                          id="cars"
                          name="cars"
                          placeholder="Choose Your Department"
                        >
                          <option value=" Choose Doctor">Choose Doctor</option>
                          <option value="saab">Saab</option>
                          <option value="fiat">Fiat</option>
                          <option value="audi">Audi</option>
                        </select>
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                        <input
                          type="number"
                          id="date"
                          name="date"
                          placeholder="Date"
                        />
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                        <input
                          type="number"
                          id="phone"
                          name="phone"
                          placeholder="Phone"
                        />
                      </div>
                    </div>

                    <div className="column column-12">
                      <input
                        className="send-message"
                        type="submit"
                        value="Send Message"
                      />
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="contact-right-content">
                <img src={ContactImg} alt="Contact us Image"></img>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
