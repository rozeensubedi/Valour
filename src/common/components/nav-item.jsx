import { Link } from "gatsby"
import React from "react"

function NavItem({ itemClass, linkClass, link, itemName, itemIcon, children }) {
  return (
      <li className={itemClass}>
        <Link className={linkClass} to={link}>
          {itemName}
          {itemIcon && itemIcon}
        </Link>
        {children}

      </li>
     
  )
}

export default NavItem
