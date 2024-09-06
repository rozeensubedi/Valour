import React from "react"
import NewsArticleItemStyle from "./news-article-item.style"
import { Link } from "gatsby"
import { CgProfile } from "react-icons/cg"
import { MdCalendarMonth } from "react-icons/md"
import ReactCurvedText from "react-curved-text"
import { FaExternalLinkAlt } from "react-icons/fa"

function NewsArticleItem({ title, content, date, author, image, link }) {
  return (
    <NewsArticleItemStyle>
      <div className="blog-content-detail">
        <div className="blog-content-image">
          <img src={image.images.fallback.src} alt={title} loading="lazy" height={"100%"} width={"100%"} />
          <Link
            to={link}
            className="curved-text-wrapper"
            aria-label="Read more about this article"
          >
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
              textProps={{ style: { fontSize: 22 } }}
              textPathProps={null}
              tspanProps={null}
              ellipseProps={null}
            />
            <FaExternalLinkAlt
              className="external-link-svg"
              size={35}
              color="#fff"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="author-date-image mb-20">
          <img className="blog-image" src={image.images.fallback.src} alt={title} loading="lazy"  height={"100%"} width={"100%"}/>
          <div className="author-and-date">
            <Link to={`#`} aria-label={`Author: ${author}`}>
              <CgProfile />
              <span>{author}</span>
            </Link>
            <div className="vertical-border"></div>
            <Link
              to={link}
              aria-label={`Read more about this article on ${date}`}
            >
              <MdCalendarMonth />
              <span>{date}</span>
            </Link>
          </div>
        </div>
        <div className="blog-description-content">
          <h3 className="site-title site-title-medium">
            <Link to={link} aria-label={`Read more about ${title}`}>
              {title}
            </Link>
          </h3>
          <p>{content}</p>
        </div>
      </div>
    </NewsArticleItemStyle>
  )
}

export default NewsArticleItem
