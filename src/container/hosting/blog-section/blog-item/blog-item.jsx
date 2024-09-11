import React from "react"
import BlogItemStyle from "./blog-item.style"
import { IoIosArrowRoundForward } from "react-icons/io"
import {navigate} from "gatsby";

function BlogItem({
  image,
  link,
  title,
  publisdedAt,
  cat,
  commentsCount,
  buttonText,
  content
}) {
  return (
    <BlogItemStyle className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
      <div className="blog-item-wrapper">
        <div className="blog-thumbnail">
          <a href={link}>
            {/* <GatsbyImage
            image={image}
            alt={title}
            /> */}
            <img src={image.images.fallback.src} alt={title} />
          </a>
        </div>
        <h3 className="site-title site-title-small">
          <a href={link}>{title}</a>
        </h3>
        <p className="blog-meta">
          <span className="published-at">{publisdedAt}</span>
          in
          <a href="#header-wrapper">{cat}</a>|
          <span className="comments-number">
            <a href="#header-wrapper">
              {commentsCount}{" "}
              {parseInt(commentsCount) > 1 ? "comments" : "comment"}
            </a>
          </span>
        </p>
        <button
        onClick={()=>{
          navigate(link, {state: {
            content: content,
            title: title,
            imageSrc: image.images.fallback.src
          }});
        }}
        className="button-small button-block view-post" >
          <span>{buttonText}</span>
          <IoIosArrowRoundForward size={30} />
        </button>
      </div>
    </BlogItemStyle>
  )
}

export default BlogItem
