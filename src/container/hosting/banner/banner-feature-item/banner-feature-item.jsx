import React from "react"

function BannerFeatureItem({
  itemClass,
  bannerSpan,
  bannerTitleClass,
  bannerTitle,
}) {
  return (
    <div className={itemClass}>
      <span>{bannerSpan}</span>
      <h3 className={bannerTitleClass}>{bannerTitle}</h3>
    </div>
  )
}

export default BannerFeatureItem
