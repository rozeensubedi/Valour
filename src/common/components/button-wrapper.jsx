import React from "react"

function ButtonWrapper({wrapperClass, text}) {
  return (
    <div className={wrapperClass}>
      <button>{text}</button>
    </div>
  )
}

export default ButtonWrapper
