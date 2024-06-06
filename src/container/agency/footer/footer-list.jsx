import React from "react"

function FooterList({title, childElement}) {
  return (
    <div className="footer-area column column-3 column-md-6 column-sm-12">
      <h2 className="footer-list-title">{title}</h2>
    {childElement}
    </div>
  )
}

export default FooterList
