import React from "react"
import BannerItemStyle from "./banner-item.style"
import { Link } from "gatsby"
import {  getImage } from "gatsby-plugin-image"

function BannerItem({ idx, image, semiTitle, title, content }) {
  const imageData = getImage(image)

  return (
    <BannerItemStyle>
      <div className="banner-section-content">
        <div className="banner-content-image">
          {idx < 1 ? (
            <img src={`${imageData.images.fallback.src}`} alt={`Banner-${idx}`} />
          ) : (
            <img src={`${imageData.images.fallback.src}`} alt={`Banner-${idx}`} loading="lazy" />
          )}
        </div>
        <div className="banner-content-detail">
          <div className="wrapper">
            <span className="sub-title">{semiTitle}</span>
            <h2
              className="site-title site-title-large"
              dangerouslySetInnerHTML={{ __html: title }}
            ></h2>
            <p dangerouslySetInnerHTML={{ __html: content }}></p>
            <Link
              to="/"
              className="button button-big button-gradient button-rounded-big"
              alt
            >
              Discover more
            </Link>
          </div>
        </div>
      </div>
    </BannerItemStyle>
  )
}

export default BannerItem
