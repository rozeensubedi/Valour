import React, { useState } from "react"
import ContactUsStyle from "./contact-us.style"
import AccordianItem from "../../../common/components/faq-item"
import { FaLongArrowAltRight } from "react-icons/fa"
import AccordianImgOne from "../../../common/assets/images/travel/accordian/accordian-image-one.webp"

function ContactUs() {
  const [panel, setPanel] = useState("panel1")

  const accordianContent = (
    <div className="column-row">
      <div className="column column-4">
        <img src={AccordianImgOne} />
      </div>
      <div className="column column-8">
        <h3 className="site-title site-title-small mb-10">
          Every h3leasure is to be welcomed and every pain
        </h3>
        <span>
          <FaLongArrowAltRight size={30} color="var(--site-primary-color)" />
          Icon Investment Strategy
        </span>
        <span>
          <FaLongArrowAltRight size={30} color="var(--site-primary-color)" />
          Icon Risk Management
        </span>
      </div>
    </div>
  )

  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="wrapper">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-sm-12">
              <div className="contact-content contact-left-content">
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
            <div className="column column-6 column-sm-12">
              <div className="contact-content contact-right-content">
                <h3 className="site-title site-title-big">Keep In Touch</h3>
                <form action="">
                  <div className="column-row">
                    <div className="column column-6 column-xs-12">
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
                    <div className="column column-6 column-xs-12">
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
                    <div className="column column-6 column-xs-12">
                    <input
                      type="submit"
                      className="button contact-submit"
                      value={"Booking"}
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
