import React from 'react'
import { SlCalender } from "react-icons/sl"
import FooterBlogItemStyle from './footer-blog-item.style'
import { GatsbyImage } from 'gatsby-plugin-image'
import { Link } from 'gatsby'

function FooterBlogItem({link, image, title,date, content}) {
  return (
   <FooterBlogItemStyle>
     <div
    
    className="post-wrapper"
  >
    <Link to={link} state={{title: title, content: content, image: image.images.fallback.src}}>
      {" "}
      <GatsbyImage image={image} alt="footer blog item" />
    </Link>
    <div className="post-title-wrapper">
      <h4>
      <Link to={link} state={{title: title, content: content, image: image.images.fallback.src}}>
      {title}
      </Link>
      </h4>
      <p className="post-date">
        <SlCalender color={"#04CE78"} />
        {date}
      </p>
    </div>
  </div>
   </FooterBlogItemStyle>
  )
}

export default FooterBlogItem