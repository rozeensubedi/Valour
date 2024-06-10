import React from "react"
import ContactUsImg from "../../../common/assets/images/agency/contact-us/contact-us-img.jpg"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"

function ContactUsInfo() {
  return (
    <div className="contact-us-infos column column-4 column-md-10 column-sm-11">
      <h2>Say Hello!</h2>
      <p className="paragraph">
        Duis convallis convallis pretium nibh ipsumtellus id interdum velit
        laoreet.
      </p>
      <img alt="contact-us-img" loading="lazy" src={ContactUsImg} />
      <div className="enquries">
        <h4>Enquries</h4>
        <div className="links-wrapper">
          <a href="#">info@example.com</a>
          <a href="#">contact@example.com</a>
        </div>
      <div className="social-links">
        <a href="#"><FaFacebookF/></a>
        <a href="#"><FaTwitter/></a>
        <a href="#"><FaLinkedinIn/></a>
      </div>
        <p>Working Hours: 8hrs</p>
      </div>
    </div>
  )
}

export default ContactUsInfo
