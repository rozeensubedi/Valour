import React from "react"
import ContactUsStyle from "./contact.style"
import ContactImg from "../../../common/assets/images/healthcare/contact/contact-img.webp"

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-sm-12" data-aos="fade-down-right">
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
                      <label htmlFor="name"></label>

                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="from-items"
                          placeholder="Your Name:"
                        />
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                      <label htmlFor="email"></label>

                        <input
                          type="text"
                          id="email"
                          name="email"
                          className="from-items"
                          placeholder="Email address:"
                        />
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                      <label htmlFor="cars"></label>

                        <select
                          id="cars"
                          name="cars"
                          className="from-items"
                          placeholder="Choose Your Department"
                        >
                          <option value="Choose Your Department">
                            Choose Your Department
                          </option>
                          <option value="saab">Department 1</option>
                          <option value="fiat">Department 2</option>
                          <option value="audi">Department 3</option>
                        </select>
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                      <label htmlFor="cars"></label>

                        <select
                          id="cars"
                          name="cars"
                          className="from-items"
                          placeholder="Choose Your Department"
                        >
                          <option value=" Choose Doctor">Choose doctor</option>
                          <option value="saab">Doctor 1</option>
                          <option value="fiat">Doctor 2</option>
                          <option value="audi">Doctor 3</option>
                        </select>
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                      <label htmlFor="date"></label>

                        <input
                          type="text"
                          id="date"
                          name="date"
                          className="from-items"
                          placeholder="mm/dd/yyyy"
                        />
                      </div>
                    </div>
                    <div className="column column-6">
                      <div className="form-group">
                      <label htmlFor="phone"></label>

                        <input
                          type="text"
                          id="phone"
                          name="phone"
                          className="from-items"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>
                    <div className="column column-12">
                    <label htmlFor="send-message"></label>

                      <input
                      id="send-message"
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
                <img src={ContactImg} alt="Contact us" data-aos="fade-left" loading="lazy"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
