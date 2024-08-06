import React from "react"

function StoreButton({link, icon, storeName}) {
  return (
    <a className="button" href={link}  aria-label={`Get ${storeName}`} 
    role="button">
      <div className="column-row">
        <div className="column column-4">
         {icon}
        </div>
        <div className="column column-8 text-wrapper">
          <span>Get it on</span>
          <span>{storeName}</span>
        </div>
      </div>
    </a>
  )
}

export default StoreButton
