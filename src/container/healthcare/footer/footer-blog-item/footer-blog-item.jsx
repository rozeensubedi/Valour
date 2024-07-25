import React from 'react'
import { SlCalender } from "react-icons/sl"
import FooterBlogItemStyle from './footer-blog-item.style'

function FooterBlogItem({index, link, image, title,date}) {
  return (
   <FooterBlogItemStyle>
     <div
    key={`footerblog-${index}`}
    className="post-wrapper"
  >
    <a href={link}>
      {" "}
      <img src={image} alt="footer blog item" />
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