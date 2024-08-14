import React from "react"

function SiteButton({link, content}) {
  return (
    <a className="site-button" href={link}>
      {content}
    </a>
  )
}

export default SiteButton
