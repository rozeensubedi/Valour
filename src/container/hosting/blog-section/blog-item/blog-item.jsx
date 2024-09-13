import React from "react"
import BlogItemStyle from "./blog-item.style"
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link } from "gatsby";

function BlogItem({image, link, title, publisdedAt, cat, commentsCount, buttonText, content}) {
  return (
    <BlogItemStyle className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
      <div className="blog-item-wrapper">
        <div className="blog-thumbnail">
          <Link to={link}  state= {{title, image, content}}>
            <img src={image} alt={title} loading="lazy"/>
          </Link>
        </div>
        <h3 className="site-title site-title-small">
          <Link to={link}  state= {{title, image, content}}>{title}</Link>
        </h3>
        <p className="blog-meta">
          <span className="published-at">{publisdedAt}</span>
          in
          <a href="#header-wrapper">{cat}</a>|
          <span className="comments-number">
            {commentsCount} {parseInt(commentsCount) > 1 ? 'comments': 'comment'}
          </span>
        </p>
        <Link className="button button-small button-block view-post" to={link}  state= {{title, image, content}}>
          <span>{buttonText}</span>
          <IoIosArrowRoundForward size={30}/>

        </Link>
      </div>
    </BlogItemStyle>
  )
}

export default BlogItem
