import React from 'react'
import TestimonialItemStyle from './testimonial-item.style'

function TestimonialItem({id, content, image, name, designation}) {
  return (
    <TestimonialItemStyle key={`testimonials${id}`} className="item">
    <p className="testimonial-content">{content}</p>
    <div className="client-info">
      <img src={image} alt={`${name}`} loading="lazy" />
      <div className="client-info-content">
        <h3>{name}</h3>
        <p>{designation}</p>
      </div>
    </div>
  </TestimonialItemStyle>
  )
}

export default TestimonialItem