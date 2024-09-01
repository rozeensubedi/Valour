import { Link } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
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
        <GatsbyImage
        image={image}
        alt={imageAlt}
        />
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
