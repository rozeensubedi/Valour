import React from "react"

function AboutFeatureItem({ itemClass, iconWrapperClass, iconImage, imageAlt, infoWrapperClass, infoTitleClass, infoTitle, infoContent }) {
  return (
    <div className={itemClass}>
      <div className={iconWrapperClass}>
        {/* <GatsbyImage
        image={iconImage}
        alt={imageAlt}
        /> */}
<img src={iconImage.images.fallback.src} alt={imageAlt}/>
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
