import { Link } from "gatsby"
import React from "react"

function ButtonWrapper({wrapperClass, text}) {
  return (
    <div className={wrapperClass}>
      <Link to="/" aria-label={text}>{text}</Link>
    </div>
  )
}

export default ButtonWrapper
