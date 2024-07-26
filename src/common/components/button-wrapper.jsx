import { Link } from "gatsby"
import React from "react"

function ButtonWrapper({wrapperClass, text}) {
  return (
    <div className={wrapperClass}>
      <button aria-label={text}>{text}</button>
    </div>
  )
}

export default ButtonWrapper
