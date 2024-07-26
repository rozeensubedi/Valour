import React from "react"
import ContactUsImg from "../../../common/assets/images/agency/contact-us/contact-us-img.webp"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import SocialIconComponent from "./social-icon-component/social-icon-component"

function ContactUsInfo({socialLinks}) {
  return (
    <div className="column column-5 column-sm-12">
      <div className="contact-right-content">
        <h3 className="site-title site-title-big">Say Hello!</h3>
        <p>
          Duis convallis convallis pretium nibh ipsumtellus id interdum velit
          laoreet.
        </p>
        <img alt="Contact Us" src={ContactUsImg} loading="lazy" />
        <div className="contact-detail-info">
          <h4 className="site-title site-title-medium">Enquries</h4>
          <div className="contact-info-group">
            <a href="#header-wrapper">info@example.com</a>
            <a href="#header-wrapper">contact@example.com</a>
          </div>
          <div className="contact-social-links">
            <div className="social-links">
              {socialLinks && socialLinks.map(({icon, link, text}, index)=>{
                return <SocialIconComponent
                key={index}
                ariaLabel={text}
                href={link}
                icon={icon}
              />
              })}
              
              <SocialIconComponent
                ariaLabel="twitter-icon"
                href="www.twitter.icon"
                icon={<FaTwitter />}
              />
              <SocialIconComponent
                ariaLabel="linkedin-icon"
                href="www.linkedin.com"
                icon={<FaLinkedinIn />}
              />
            </div>
            <p>Working Hours: 8hrs</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUsInfo
