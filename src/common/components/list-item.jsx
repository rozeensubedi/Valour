import React, { memo } from "react"

function ListItem({ listClass, link, text, linkClass }) {
  return (
    <li className={listClass}>
      <a className={linkClass} href={link}>
        {text}
      </a>
    </li>
  )
}

export default memo(ListItem)
