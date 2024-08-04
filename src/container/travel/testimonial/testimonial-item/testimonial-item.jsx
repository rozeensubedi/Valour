import React from 'react'
import { FaQuoteLeft } from "react-icons/fa"
import { FaStar } from "react-icons/fa6"
import TestimonialImgOne from "../../../../common/assets/images/travel/testimonial/testimonial-image-one.webp"
import AuthorImgOne from "../../../../common/assets/images/travel/testimonial/testimonial-image-two.webp"
function TestimonialItem({image, content, name, designation}) {
  return (
    <div className="testimonial-content-detail">
    <div className="column-row">
      <div className="column column-5 column-sm-12 mb-sm-20">
        <div className="testimonial-left-content">
          <div className="testimonial-content-image">
            <img src={image} alt={`${name}-testimonial`} />
          </div>
        </div>
      </div>
      <div className="column column-7 column-sm-12">
        <div className="testimonial-right-content">
          <div className="quote-icon">
            <FaQuoteLeft />
          </div>
          <p>
           {content}
          </p>
          <div className="star-icon">
            <ul>
              <li>
                <FaStar size={25} />
              </li>
              <li>
                <FaStar size={25} />
              </li>
              <li>
                <FaStar size={25} />
              </li>
              <li>
                <FaStar size={25} />
              </li>
              <li>
                <FaStar size={25} />
              </li>
            </ul>
          </div>
          <div className="testimonial-author">
            <div className="testimonial-author-image">
              <img src={image} alt="" />
            </div>
            <div className="testimonial-author-detail">
              <h3 className="site-title site-title-medium">
                {name}
              </h3>
              <span>{designation}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default TestimonialItem