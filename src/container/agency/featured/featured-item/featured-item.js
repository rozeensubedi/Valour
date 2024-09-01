import React from "react"
import FeaturedItemStyle from "./featured-item.style"
import { GatsbyImage, getImage } from "gatsby-plugin-image";

function FeaturedItem({title,img, description}, index) {

  const imageData = getImage(img.src.childImageSharp.gatsbyImageData);


  return (
    <FeaturedItemStyle className="featured-content-info">
        <div className="featured-icons">
        <GatsbyImage image={imageData} alt={img.alt} loading="lazy" />

        </div>
        <h3 className="site-title site-title-small">{title}</h3>
        <p>{description}</p>
    </FeaturedItemStyle>
  )
}

export default FeaturedItem
