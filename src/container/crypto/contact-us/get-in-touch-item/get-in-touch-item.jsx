import React from "react"
import { FaRegAddressCard } from "react-icons/fa"

function GetInTouchItem({ icon, text }) {
  return (
    <div className="contact-info-item mb-20">
      <div className="column-row">
        <div className="column column-2 column-xs-12 mb-xs-10">{icon}</div>
        <div className="column column-10 column-xs-12">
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
