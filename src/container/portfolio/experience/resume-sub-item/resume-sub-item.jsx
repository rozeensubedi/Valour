import React from "react"

function ResumeSubItem({description, itemTitle, place, ribbon, mainClass, subClass, titleWrapperClass, ribbonClass}) {
  return (
    <div  className={mainClass}>
      <div className={subClass}>
        <div className={titleWrapperClass}>
          <h4 className="site-title site-title-small">{itemTitle}</h4>
          <span>{place}</span>
        </div>
        {ribbon && <div className={ribbonClass}>{ribbon}</div>}
      </div>
      <p>{description}</p>
    </div>
  )
}

export default ResumeSubItem
