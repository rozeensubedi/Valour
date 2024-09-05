import React from "react"
import { PiQuotesBold } from "react-icons/pi"
import { BiSolidLeftArrow } from "react-icons/bi"
function TestimonialItem({
    itemClass, imageWrapperClass, image, altImage, infoClass,infoContent, titleClass, title, semiTitleClass, semiTitle }) {
  return (
      <div className={itemClass}>
        <div className={imageWrapperClass}>
          {/* <GatsbyImage image={image} alt={altImage}/> */}
          <img src={image.images.fallback.src} alt={altImage} />
        </div>
        <div className={infoClass}>
          <BiSolidLeftArrow />
          <PiQuotesBold />
          <p>
           {infoContent}
          </p>
          <h3 className={titleClass}>{title}</h3>
          <span className={semiTitleClass}>{semiTitle}</span>
        </div>
      </div>
  )
}
export default TestimonialItem