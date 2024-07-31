import React from "react"
import NewsArticleItemStyle from "./news-article-item.style"
import BlogOneImage from "../../../../common/assets/images/travel/news-articles/blog-1.jpg"
import { Link } from "gatsby"
import { CgProfile } from "react-icons/cg"
import { MdCalendarMonth } from "react-icons/md"
import ReactCurvedText from "react-curved-text"
import { FaExternalLinkAlt } from "react-icons/fa"

function NewsArticleItem() {
  return (
    <NewsArticleItemStyle>
      <div className="blog-item mb-30">
        <div className="blog-item-image-hover">
          <img src={BlogOneImage} loading="lazy" />
          <Link to="/" className="curved-text-wrapper">
            <ReactCurvedText
              width={170}
              height={170}
              cx={85}
              cy={85}
              rx={85}
              ry={85}
              startOffset={50}
              reversed={false}
              text="Read More - - - - Read More - - - - Read More - - - -"
              svgProps={{ className: "rotating-curved-text" }}
              textProps={{ style: { fontSize: 24 } }}
              textPathProps={null}
              tspanProps={null}
              ellipseProps={null}
            />
            <FaExternalLinkAlt
              className="external-link-svg"
              size={50}
              color="#fff"
            />
          </Link>
        </div>
        <div className="author-date-image mb-20">
          <img className="blog-image" src={BlogOneImage} loading="lazy" />
          <div className="author-and-date">
            <Link to="">
              <CgProfile />
              <span>Emma Mark</span>
            </Link>
            <div className="vertical-border"></div>
            <Link to="/">
              <MdCalendarMonth />
              <span>July 24, 2024</span>
            </Link>
          </div>
        </div>
        <div className="blog-description-content">
          <h3 className="site-title site-title-medium">
            <Link to="/">Island Hopping and Weather</Link>
          </h3>
          <p className="blog-item-description">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis,
            quis reprehenderit quas, id recusandae ipsum earum placeat
          </p>
        </div>
      </div>
    </NewsArticleItemStyle>
  )
}

export default NewsArticleItem
