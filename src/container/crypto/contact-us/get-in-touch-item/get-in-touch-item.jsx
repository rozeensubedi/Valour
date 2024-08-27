import React from "react"
import { FaRegAddressCard } from "react-icons/fa"

function GetInTouchItem({ icon, text }) {
  return (
    <div className="contact-info-item mb-20">
      <div className="column-row">
        <div className="column column-2">{icon}</div>
        <div className="column column-10">
          <span
            className="contact-info-text"
            dangerouslySetInnerHTML={{ __html: text }}
          />
        </div>
      </div>
    </div>
  )
}

export default GetInTouchItem
