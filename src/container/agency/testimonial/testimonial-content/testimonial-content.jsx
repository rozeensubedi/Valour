import React from "react"

import Slider from "react-slick"
import TestimonialContentStyle from "./testimonial-content.style"
import TestimonialItem from "../testimonial-item/testimonial-item"
function TestimonialContent({testimonialsList, testimonialSettings}) {
    
  return (
    <TestimonialContentStyle>
        <div className="testimonial-content-area">
      <span className="sub-title">Our clients</span>
      <h2 className="site-title site-title-mebium mb-30">What Client's Say?</h2>
      <Slider {...testimonialSettings}>
        {testimonialsList.map(item => {
          return (
            <TestimonialItem
            key={`testimonials${item.id}`} 
            id={item.id}
            content={item.content}
            image={item.img}
            name={item.name}
            designation={item.designation}
            />
            
          )
        })}
      </Slider>
      <div className="slider"></div>
    </div>
    </TestimonialContentStyle>
  )
}

export default TestimonialContent
