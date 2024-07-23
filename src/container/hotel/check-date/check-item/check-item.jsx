import React from "react"
import CheckItemStyle from "./check-item.style"

function CheckItem({ children, labelName, htmlFor }) {
  return (
    <CheckItemStyle className="check-from-field">
      <label htmlFor={htmlFor}>{labelName}</label>
      {children}
    </CheckItemStyle>
  )
}

export default CheckItem
