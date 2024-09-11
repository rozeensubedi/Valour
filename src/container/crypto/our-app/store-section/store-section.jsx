import React from "react"

function StoreSection({ items, alignment, logos }) {
 
  return (
    <div className={`store-section store-section-${alignment}`}>
      {logos &&
        logos.map(({ image, text }, index) => {
          return (
            <div key={`${text}-logo-${index}`} className="store-item-wrapper">
              <img src={image.publicURL} alt={text} loading="lazy" />
              <p>{text}</p>
            </div>
          )
        })}
    </div>
  )
}

export default StoreSection
