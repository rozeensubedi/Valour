import React from "react"
import { RiCustomerService2Fill } from "react-icons/ri"
import { FaMapMarkedAlt } from "react-icons/fa"
import { ContactUsStyleWrapper } from "./contact-us.style"
import ContactCard from "./contact-card"
import ContactFormArea from "./contact-form-area"

function ContactUs() {
  return (
    <ContactUsStyleWrapper>
      <div className="wrapper">
        <h2>Feel Free to Connect With Us</h2>
        <div className="column-row">
          <ContactCard />
          <ContactCard />
          <ContactCard />
        </div>

        <ContactFormArea />
      </div>
    </ContactUsStyleWrapper>
  )
}

export default ContactUs
