import React from "react"

function ResumeItem({subTitle, title, children}) {
  return (
    <div className="experience-section-content">
      <span className="sub-title">{subTitle}</span>
      <h3 className="site-title site-title-medium">{title}</h3>
      <div className="experience-content-list">
        {children}
      </div>
    </div>
  )
}

export default ResumeItem
