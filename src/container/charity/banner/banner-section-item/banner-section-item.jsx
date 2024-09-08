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
        <img src={image.images.fallback.src} alt={`Banner for ${title}`} />
      </div>
      <div className="banner-content-detail">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title" aria-label={`Subtitle: ${subTitle}`}>
              {subTitle}
            </span>
            <h1 className="site-title site-title-large">{title}</h1>
            <div className="section-subtitle">{description}</div>
          </header>
          <div className="banner-button-list">
            <Link
              className="button button-rounded-medium"
              to={link}
              aria-label={`Join us now: ${title}`}
            >
              Join us now
            </Link>
            <Link
              className="button button-outline button-rounded-medium"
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
