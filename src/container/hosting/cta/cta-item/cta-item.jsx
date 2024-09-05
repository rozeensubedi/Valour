import { Link } from "gatsby"
import React from "react"
import { IoIosArrowRoundForward } from "react-icons/io"

function CtaItem({
  itemClass,
  imageWrapperClass,
  image,
  imageAlt,
  ctaDetailClass,
  titleClass,
  title,
  content,
  buttonClass,
  buttonText,
}) {
  return (
    <div className={itemClass}>
      <div className={imageWrapperClass}>
        {/* <GatsbyImage
        image={image}
        alt={imageAlt}
        /> */}
        <img src={image.images.fallback.src} alt={imageAlt} loading="lazy"/>
      </div>
      <div className={ctaDetailClass}>
        <h3 className={titleClass}>{title}</h3>
        <p>{content}</p>
        <Link
          className={`${buttonClass}`}
          to="/"
          aria-label={buttonText}
        >
          <span>{buttonText}</span>
          <IoIosArrowRoundForward size={25} />
        </Link>
      </div>
    </div>
  )
}

export default CtaItem
