import React from "react"
import ContactUsImg from "../../../common/assets/images/agency/contact-us/contact-us-img.webp"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import SocialIconComponent from "./social-icon-component/social-icon-component"

function ContactUsInfo({ socialLinks }) {
  return (
    <div className="column column-5 column-sm-12">
      <div className="contact-right-content">
        <h3 className="site-title site-title-big">Say Hello!</h3>
        <p>
          Duis convallis convallis pretium nibh ipsumtellus id interdum velit
          laoreet.
        </p>
        <div className="contact-detail-info">
          <h4 className="site-title site-title-medium">Enquries</h4>
          <div className="column-row mb-30">
            <div className="column column-6">
              <div className="contact-info-group">
                <h4>New York</h4>
                <a href="#header-wrapper">New York, USA</a>
                <a href="#header-wrapper">London, UK</a>
              </div>
            </div>
            <div className="column column-6">
              <div className="contact-info-group">
                <h4>Phone</h4>
                <a href="#header-wrapper">+1 (123) 456 78 90</a>
                <a href="#header-wrapper">+012 345 67 89</a>
              </div>
            </div>
          </div>
          <div className="contact-social-links">
            <div className="social-links">
              {socialLinks &&
                socialLinks.map(({ icon, link, text }, index) => {
                  return (
                    <SocialIconComponent
                      key={index}
                      ariaLabel={text}
                      href={link}
                      icon={icon}
                    />
                  )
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
          <div className="email">
            <h4>Email</h4>
            <a href="mailto:no-reply@wpmotif.com">no-reply@wpmotif.com</a>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUsInfo
