import React from "react"
import { TestimonialWrapper } from "./testimonial.style"
import BlockSelection from "./block-selection"

function Testimonial({testimonials}) {

  return (
    <TestimonialWrapper id="testimonial">
      <section className="site-section site-testimonial-section">
       <BlockSelection testimonials={testimonials}/>
      </section>
    </TestimonialWrapper>
  )
}

export default Testimonial
