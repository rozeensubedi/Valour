import React from "react"
import LogoImg from "../../../common/assets/images/agency/icon/logo.webp"

function FooterInfo({socialLinks}) {
  return (
    <div className="column column-3 column-sm-6 column-xs-12 mb-30">
      <img src={LogoImg} loading="lazy" alt="Social Link"/>
      <p>
        Lorem ipsum dolor sit amet consectetur. Sed amet eget gravida nec totor
        sit amet consectetur. Sed amet eget gravida nec totor.
      </p>
      <ul className="social-links">
        {socialLinks && socialLinks.map(({icon, link, text},index)=>{
          return <li key={`footer-social-links-${text}`}><a aria-label={`Link to ${icon}`} href={link}>{icon} </a></li>
        })}
      </ul>
    </div>
  )
}

export default FooterInfo
