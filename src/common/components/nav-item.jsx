import { Link } from "gatsby"
import React from "react"

function NavItem({ itemClass, linkClass, link, itemName, itemIcon, children }) {
  return (
    <div className={itemClass}>
      <li>
        <Link className={linkClass} to={link}>
          {itemName}
          {itemIcon}
        </Link>
      </li>
      {children}
     
    </div>
  )
}

export default NavItem
