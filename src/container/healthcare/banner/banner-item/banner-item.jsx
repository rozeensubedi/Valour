import React from "react"
import BannerItemStyle from "./banner-item.style"

function BannerItem({ title, link, buttonText, image, content }) {
  return (
    <BannerItemStyle>
      <div className="slider-content">
        <div className="column-row">
          <div className="column column-6 column-sm-12 mb-sm-40">
            <div className="banner-left-content">
              <h2 className="site-title site-title-big">{title}</h2>
              <p>{content}</p>
              <button>
                <a href={link}>{buttonText}</a>
              </button>
            </div>
          </div>
          <div className="column column-6 column-sm-12">
            <div className="banner-right-content">
              {/* <GatsbyImage image={image} alt={`Banner for ${title}`} /> */}
              <img src={image.images.fallback.src} alt={`Banner for ${title}`} />
            </div>
          </div>
        </div>
      </div>
    </BannerItemStyle>
  )
}

export default BannerItem
