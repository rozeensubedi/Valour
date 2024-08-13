import React from "react"
import GooglePlay from "../../../../common/assets/images/crypto/our-app/google-play.svg"

function StoreSection({ items, alignment }) {
  return (
    <div className={`store-section store-section-${alignment}`}>
      <div className="store-item-wrapper">
        <img src={GooglePlay} alt="Google Play Store" loading="lazy"/>
        <p>Google Play</p>
      </div>
      <div className="store-item-wrapper">
        <img src={GooglePlay} alt="Google Play Store" loading="lazy"/>
        <p>Google Play</p>
      </div>
    </div>
  )
}

export default StoreSection
