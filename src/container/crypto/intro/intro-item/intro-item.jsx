import React from "react"

function IntroItem({icon, title, description}) {
  return (
    <div className="intro-feature-list">
      <h4 className="site-title site-title-small">
        <span>
          {icon}
        </span>
       {title}
      </h4>
      <p>
       {description}
      </p>
    </div>
  )
}

export default IntroItem
