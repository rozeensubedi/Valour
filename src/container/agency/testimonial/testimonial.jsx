import React from "react"
import { TestimonialWrapper } from "./testimonial.style"
import BlockSelection from "./block-selection"

function Testimonial() {

  return (
    <TestimonialWrapper>
      <section className="site-section site-testimonial-section">
       <BlockSelection/>
      </section>
    </TestimonialWrapper>
  )
}

export default Testimonial
