import React from "react"
import ContactUsStyle from "./contact.style"
import PlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp"
import ContactLeftContent from "./contact-left-content"

function ContactUs() {
  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div
              className="column column-6 column-md-7 column-sm-12"
              data-aos="fade-down-right"
            >
            <ContactLeftContent/>
            </div>
            <div className="column column-6 column-md-5 column-sm-12">
              <div className="contact-right-content">
                <img
                  src={PlaceholderLandscape}
                  alt="Contact us"
                  data-aos="fade-left"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs
