import React from "react"

function FooterList({title, childElement}) {
  return (
    <div className="column column-3 column-sm-6 column-xs-12 mb-30">
      <h2 className="site-title site-title-medium">{title}</h2>
      {childElement}
    </div>
  )
}

export default FooterList
