import React from 'react'

function AppInfoItem({icon, title}) {
  return (
    <li>
    <span className="tick-icon">
      {icon}
    </span>
    <span>{title} </span>
  </li>
  )
}

export default AppInfoItem