import React, { memo } from "react"
import ContactUsImg from "../../../common/assets/images/agency/contact-us/contact-us-img.jpg"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"

function ContactUsInfo() {
  return (
    <div className="column column-5 column-sm-12">
      <div className="contact-right-content">
        <h3 className="site-title site-title-big">Say Hello!</h3>
        <p>
          Duis convallis convallis pretium nibh ipsumtellus id interdum velit
          laoreet.
        </p>
        <img alt="contact-us-img" loading="lazy" src={ContactUsImg} />
        <div className="contact-detail-info">
          <h4 className="site-title site-title-medium">Enquries</h4>
          <div className="contact-info-group">
            <a href="#">info@example.com</a>
            <a href="#">contact@example.com</a>
          </div>
          <div className="contact-social-links">
            <div className="social-links">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaLinkedinIn />
              </a>
            </div>
            <p>Working Hours: 8hrs</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(ContactUsInfo)
