import React from "react"

function IntroItem({icon, title, description}) {
  return (
    <div className="intro-feature-list">
      <h3 className="site-title site-title-medium">
        <span>
          {icon}
        </span>
       {title}
      </h3>
      <p>
       {description}
      </p>
    </div>
  )
}

export default IntroItem
