import React from 'react'
import { SlCalender } from "react-icons/sl"
import FooterBlogItemStyle from './footer-blog-item.style'
import { GatsbyImage } from 'gatsby-plugin-image'

function FooterBlogItem({link, image, title,date}) {
  return (
   <FooterBlogItemStyle>
     <div
    
    className="post-wrapper"
  >
    <a href={link}>
      {" "}
      <GatsbyImage image={image} alt="footer blog item" />
    </a>
    <div className="post-title-wrapper">
      <h4>
        <a href={link}>{title}</a>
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