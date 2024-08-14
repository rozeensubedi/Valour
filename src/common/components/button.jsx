import { Link } from "gatsby"
import React from "react"

function Button({ classList, text, link }) {
  return (
    <Link to={link} aria-label={text} className={classList}>
      {text}
    </Link>
  )
}

export default Button
