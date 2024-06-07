import React from "react"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"

function FooterInfo() {
  return (
    <div className="footer-content-and-social column column-3 column-md-6 column-sm-12">
      <h1 className="footer-title">Doji</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur. Sed amet eget gravida nec totor.
      </p>
      <div className="social-links">
        <a href="https://www.facebook.com">
          <FaFacebookF />
        </a>
        <a href="https://www.twitter.com">
          <FaTwitter />
        </a>
        <a href="https://www.linkedin.com">
          <FaLinkedinIn />
        </a>
      </div>
    </div>
  )
}

export default FooterInfo
