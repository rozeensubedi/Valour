import React, { useState } from "react"
import ContactUsStyle from "./contact-us.style"
import AccordianItem from "../../../common/components/faq-item"
import AccordianImage from "../../../common/assets/images/travel/accordian/accordian-image.jpg";

function ContactUs() {
  const [panel, setPanel] = useState("panel1")

  const accordianContent = (
    <div className="column-row accordian-content-wrapper">
      <div className="column column-4">
        <img src={AccordianImage}/>
      </div>
      <div className="column column-8">
        <p>Every pleasure is to be welcomed and every pain</p>
        <div className="content-item">Icon Investment Strategy</div>
        <div className="content-item">Icon Risk Management</div>
      </div>
    </div>
  )

  return (
    <ContactUsStyle>
      <div className="wrapper contact-us-wrapper">
        <div className="column-row">
          <div className="column column-6 faq-area">
            <div className="faq-area-wrapper">
              <AccordianItem
                title={"Accordian Title"}
                content={accordianContent}
                expanded={panel}
                handleChange={() => {
                  setPanel("panel1")
                }}
                panel={`panel1`}
              />
              <AccordianItem
                title={"Accordian Title"}
                content={accordianContent}
                expanded={panel}
                handleChange={() => {
                  setPanel("panel2")
                }}
                panel={`panel2`}
              />
            </div>
          </div>
          <div className="column column-6 form-area">
            <div className="form-area-wrapper">
              <h3 className="site-title site-title-big mb-20">Keep In Touch</h3>
              <form action="">
                <div className="column-row">
                  <div className="column-6">
                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="First Name"
                      />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                      />
                      <input
                        type="text"
                        id="query"
                        name="query"
                        placeholder="How Can I Help you?"
                      />
                    </div>
                  </div>
                  <div className="column-6">
                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="query"
                        name="query"
                        placeholder="How Can I Help you?"
                      />

                      <input
                        type="number"
                        id="phone"
                        name="phone"
                        placeholder="Mobile Number"
                      />
                      <input
                        type="text"
                        id="messages"
                        name="messages"
                        placeholder="Your Messages"
                      />
                    </div>
                  </div>
                  <input
                    type="submit"
                    className="button contact-submit"
                    value={"Booking"}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
