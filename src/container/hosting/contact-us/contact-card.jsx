import React from 'react'
import { RiCustomerService2Fill } from "react-icons/ri"
function ContactCard() {
  return (
    <div className="column column-4">
    <div className="contact-info-wrapper">
      <div className="icon-wrapper">
        <RiCustomerService2Fill size={50} />
      </div>
      <div className="contact-info-content-wrapper">
        <ul>
          <li>+14587565</li>
          <li>+135987565</li>
        </ul>
      </div>
    </div>
  </div>
  )
}

export default ContactCard