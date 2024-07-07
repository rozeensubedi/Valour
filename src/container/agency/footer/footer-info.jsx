import React from "react"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import LogoImg from "../../../common/assets/images/agency/icon/logo.webp"

function FooterInfo() {
  return (
    <div className="column column-3 column-sm-6 column-xs-12 mb-30">
      <img src={LogoImg}></img>
      <p>
        Lorem ipsum dolor sit amet consectetur. Sed amet eget gravida nec totor
        sit amet consectetur. Sed amet eget gravida nec totor.
      </p>
      <div className="social-links">Social Links</div>
    </div>
  )
}

export default FooterInfo
