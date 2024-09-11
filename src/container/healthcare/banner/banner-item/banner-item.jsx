import React from "react"
import BannerItemStyle from "./banner-item.style"
import { Link } from "gatsby"

function BannerItem({ title, link, buttonText, image, content }) {
  return (
    <BannerItemStyle>
      <div className="slider-content">
        <div className="column-row">
          <div className="column column-6 column-sm-12">
            <div className="banner-left-content">
              <header className="section-header">
                <h2 className="site-title site-title-big">{title}</h2>
                <div className="section-subtitle">{content}</div>
              </header>
              <Link to="/" className="button button-rounded-small">
                {buttonText}
              </Link>
              <p></p>
            </div>
          </div>
          <div className="column column-6 column-sm-12">
            <div className="banner-right-content">
              {/* <GatsbyImage image={image} alt={`Banner for ${title}`} /> */}
              <img
                src={image.images.fallback.src}
                alt={`Banner for ${title}`}
              />
            </div>
          </div>
        </div>
      </div>
    </BannerItemStyle>
  )
}

export default BannerItem
