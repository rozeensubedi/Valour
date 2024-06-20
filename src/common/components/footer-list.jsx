import React from "react"

function FooterList({footerClass, titleClass,  title, childElement}) {
  return (
    <div className={footerClass}>
      <h2 className={titleClass}>{title}</h2>
      {childElement}
    </div>
  )
}

export default FooterList