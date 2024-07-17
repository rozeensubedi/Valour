import React from "react"

function CtaItem({itemClass, imageWrapperClass, image, imageAlt, ctaDetailClass, titleClass, title, content, buttonClass, buttonText}) {
  return (
    <div className={itemClass}>
      <div className={imageWrapperClass}>
        <img src={image} alt={imageAlt} loading="lazy"></img>
      </div>
      <div className={ctaDetailClass}>
        <h3 className={titleClass}>
          {title}
        </h3>
        <p>
          {content}
        </p>
        <div className={buttonClass}>
          <button aria-label={buttonText}>{buttonText}</button>
        </div>
      </div>
    </div>
  )
}

export default CtaItem
