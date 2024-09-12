import React from "react"

function AboutFeatureItem({ itemClass, iconWrapperClass, iconImage, imageAlt, infoWrapperClass, infoTitleClass, infoTitle, infoContent }) {
  return (
    <div className={itemClass}>
      <div className={iconWrapperClass}>
        <img src={iconImage}  alt={imageAlt} loading="lazy"></img>
      </div>
      <div className={infoWrapperClass}>
        <h4 className={infoTitleClass}>{infoTitle}</h4>
        <p>
          {infoContent}
        </p>
      </div>
    </div>
  )
}

export default AboutFeatureItem
