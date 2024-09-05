import React from "react"
import TestimonialItemStyle from "./testimonial-item.style"
import {  getImage } from "gatsby-plugin-image"

function TestimonialItem({ content, image, name, designation, alt }) {
  const imageData = getImage(image.childImageSharp)
  return (
    <TestimonialItemStyle className="item">
      <p className="testimonial-content">{content}</p>
      <div className="client-info">
        {/* <GatsbyImage image={imageData} alt={alt} loading="lazy" />{" "} */}
        <img src={imageData.images.fallback.src} alt={alt} loading="lazy"/>
        <div className="client-info-content">
          <h3>{name}</h3>
          <p>{designation}</p>
        </div>
      </div>
    </TestimonialItemStyle>
  )
}

export default TestimonialItem
