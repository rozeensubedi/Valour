import React from "react"
import { Link } from "gatsby"

function StoreButton({ link, icon, storeName }) {
  return (
    <Link
      className="button"
      href={link}
      aria-label={`Get ${storeName}`}
      role="button"
    >
      <span>{icon}</span>
      <div>
        <span>Get it on</span>
        <span>{storeName}</span>
      </div>
    </Link>
  )
}

export default StoreButton
