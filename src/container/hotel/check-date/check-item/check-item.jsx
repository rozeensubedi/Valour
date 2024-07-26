import React from "react"
import CheckItemStyle from "./check-item.style"

function CheckItem({ children, labelName, htmlFor }) {
  return (
    <CheckItemStyle className="check-from-field">
      <div className="check-from-items">
        <label htmlFor={htmlFor}>{labelName}</label>
        {children}
      </div>
    </CheckItemStyle>
  )
}

export default CheckItem
