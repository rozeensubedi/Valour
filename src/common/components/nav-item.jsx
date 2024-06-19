import React from "react"

function NavItem({itemClass, linkClass, link, itemName, itemIcon, children}) {
  return (
    <div className={itemClass}>
      <li>
        <a className={linkClass} href={link}>
          {itemName}
          {itemIcon}
        </a>
      </li>
      {children}
    </div>
  )
}

export default NavItem
