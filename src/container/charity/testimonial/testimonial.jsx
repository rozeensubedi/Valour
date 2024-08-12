import React from 'react'
import TestimonialStyle from './testimonial.style'

function Testimonial() {
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30"></div>
            <div className="column column-6 column-sm-12">
              <span className="sub-title">Testimonial</span>
              <h2 className="site-title site-title-big">
                What Our People’s Say About Risehands
              </h2>
            </div>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial