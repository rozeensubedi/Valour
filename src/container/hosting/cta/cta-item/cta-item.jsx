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
        <img src={image} alt={imageAlt} loading="lazy"></img>
      </div>
      <div className={ctaDetailClass}>
        <h3 className={titleClass}>{title}</h3>
        <p>{content}</p>
        <Link
          className={`button ${buttonClass}`}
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
