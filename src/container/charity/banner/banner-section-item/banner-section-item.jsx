import { Link } from "gatsby"
import React from "react"

function BannerSectionItem({
  image,
  subTitle,
  title,
  description,
  link,
  imageAlt,
}) {
  return (
    <div className="banner-section-content">
      <div className="banner-content-image">
        <img src={image} alt={`Banner for ${title}`}/>
      </div>
      <div className="banner-content-detail">
        <div className="wrapper">
          <span className="sub-title" aria-label={`Subtitle: ${subTitle}`}>
            {subTitle}
          </span>
          <h1 className="site-title site-title-large">{title}</h1>
          <p>{description}</p>
          <div className="banner-content-button">
            <Link
              className="site-button"
              to={link}
              aria-label={`Join us now: ${title}`}
            >
              Join us now
            </Link>
            <Link
              className="site-button"
              to={link}
              aria-label={`Donate now: ${title}`}
            >
              Donate now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerSectionItem
