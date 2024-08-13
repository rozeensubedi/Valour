import React from "react"
import {ContactUsStyleWrapper} from "./contact-us.style"
import ContactFormArea from "./contact-form-area"
function ContactUs() {
    return (
        <ContactUsStyleWrapper className="site-section section-spacing-medium site-contact-section">
            <div className="wrapper">
                <ContactFormArea/>
            </div>
        </ContactUsStyleWrapper>
    )
}
export default ContactUs
