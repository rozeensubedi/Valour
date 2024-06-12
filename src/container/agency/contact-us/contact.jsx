import React from "react"
import ContactUsForm from "./contact-us-form"
import ContactUsInfo from "./contact-us-info"
import { ContactUsStylingWrapper } from "./contact.style"

function Contact() {
  return (
   <ContactUsStylingWrapper>
     <div id="contact" className="site-section site-contact-section">
      <div className="wrapper">
        <div className="column-row">
            <ContactUsForm/>
            <ContactUsInfo/>
        </div>
      </div>
    </div>
   </ContactUsStylingWrapper>
  )
}

export default Contact
