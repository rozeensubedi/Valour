import React from 'react'
import { SlCalender } from "react-icons/sl"
import FooterBlogItemStyle from './footer-blog-item.style'
import { Link } from 'gatsby'

function FooterBlogItem({link, image, title,date}) {
  return (
   <FooterBlogItemStyle>
     <div
    
    className="post-wrapper"
  >
    <Link to={link} >
      {" "}
      <img src={image} alt={`${title}`}/>
    </Link>
    <div className="post-title-wrapper">
      <h4>
      <Link to={link} >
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