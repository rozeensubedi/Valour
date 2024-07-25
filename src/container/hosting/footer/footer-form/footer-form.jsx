import React from 'react'
import FooterFormStyle from './footer-form.style'

function FooterForm() {
  return (
    <FooterFormStyle action="">
    <div className="form-email-wrapper">
      <input type="email" placeholder="Enter your email" />
      <a className="button-subscribe" href="#header-wrapper">
        Submit
      </a>
    </div>
  </FooterFormStyle>
  )
}

export default FooterForm