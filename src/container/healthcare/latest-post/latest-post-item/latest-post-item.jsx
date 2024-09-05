import React from 'react'
import { Link } from "gatsby"
import { FaRegCalendarAlt } from "react-icons/fa"
import { FaRegUserCircle } from "react-icons/fa"
import LatestPostItemStyle from './latest-post-item.style'

function LatestPostItem({animationAttribute, image, tags, author, date, title, content, link}) {
  return (
    <LatestPostItemStyle
    className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
    data-aos={animationAttribute}
  >
    <div className="blog-section-content">
      <div className="blog-content-image">
        {/* <GatsbyImage image={image} alt="Blog Section" /> */}
        <img src={image.images.fallback.src} alt="blog Section" />
        <div className="blog-content-category">
          <span>{tags}</span>
        </div>
      </div>
      <div className="blog-content-detail">
        <div className="blog-content-meta">
          <span>
            <FaRegUserCircle />
            {author}
          </span>
          <span>
            <FaRegCalendarAlt />
            {date}
          </span>
        </div>
        <h3 className="site-title site-title-medium">
          {title}
        </h3>
        <p>{content}</p>
        <Link href={link}>View Blog Post</Link>
      </div>
    </div>
  </LatestPostItemStyle>
  )
}

export default LatestPostItem