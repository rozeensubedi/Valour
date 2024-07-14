import React from "react"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import LogoImg from "../../../common/assets/images/agency/icon/logo.webp"

function FooterInfo({socialLinks}) {
  return (
    <div className="column column-3 column-sm-6 column-xs-12 mb-30">
      <img src={LogoImg} loading="lazy" alt="Social Link Image"/>
      <p>
        Lorem ipsum dolor sit amet consectetur. Sed amet eget gravida nec totor
        sit amet consectetur. Sed amet eget gravida nec totor.
      </p>
      <ul className="social-links">
        {socialLinks && socialLinks.map(({icon, link},index)=>{
          return <li key={`footer-social-links-${index}`}><a aria-label={`Link to ${icon}`} href={link}>{icon} </a></li>
        })}
      </ul>
    </div>
  )
}

export default FooterInfo
