import React from "react"
import { ContactUsStyleWrapper } from "./contact-us.style"
import ContactFormArea from "./contact-form-area"

function ContactUs() {
  return (
    <ContactUsStyleWrapper>
      <div className="site-section site-contact-section">
        <div className="wrapper">
          <ContactFormArea />
        </div>
      </div>
    </ContactUsStyleWrapper>
  )
}

export default ContactUs
