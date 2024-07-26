import React from "react"
import BannerItemStyle from "./banner-item.style"
import { Link } from "gatsby"

function BannerItem({idx, image, semiTitle, title, content}) {
  return (
    <BannerItemStyle>
      <div className="slider-image">
        {idx < 1 ? (
          <img src={image} alt={`slide ${idx}`} />
        ) : (
          <img src={image} alt={`slide ${idx}`} loading="lazy" />
        )}
      </div>
      <div className="slider-details">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <span className="sub-title mb-30">{semiTitle}</span>
              <h2
                className="site-title site-title-large mb-30"
                dangerouslySetInnerHTML={{ __html: title }}
              ></h2>
              <p dangerouslySetInnerHTML={{ __html: content }}></p>
              <Link  to="/" className="button banner-button">Discover more</Link>
            </div>
          </div>
        </div>
      </div>
    </BannerItemStyle>
  )
}

export default BannerItem
