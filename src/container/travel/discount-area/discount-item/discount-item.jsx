import React from "react"

function DiscountItem({icon, text}) {
  return (
    <li className="mb-10">
      {icon}
    {text}
    </li>
  )
}

export default DiscountItem
