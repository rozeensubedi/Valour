import { Link } from "gatsby"
import React from "react"

function GSContainerOne({icon, title, content, btnContent, link}) {
  return (
    <div className="started-detail-one">
      <div className="started-icon mb-20">
        {icon}
      </div>
      <h3 className="site-title site-title-medium mb-20">{title}</h3>
      <p className="mb-20">
        {content}
      </p>
      <div className="link-wrapper">
        <Link to={link} className="button button-rounded-small">
          {btnContent}
        </Link>
      </div>
    </div>
  )
}

export default GSContainerOne
