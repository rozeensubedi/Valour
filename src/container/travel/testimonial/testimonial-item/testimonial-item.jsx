import React from 'react'
import { FaQuoteLeft } from "react-icons/fa"
import { FaStar } from "react-icons/fa6"
function TestimonialItem({image, content, name, designation, sideImage
}) {
  return (
    <div className="testimonial-content-detail">
    <div className="column-row">
      <div className="column column-5 column-sm-12 mb-sm-20">
        <div className="testimonial-left-content">
          <div className="testimonial-content-image">
            <img src={sideImage} alt={`${name}-testimonial`} />
          </div>
        </div>
      </div>
      <div className="column column-7 column-sm-12">
        <div className="testimonial-right-content">
          <span><FaQuoteLeft size={60} color="var(--site-secondary-color)"/></span>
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
          <div className="testimonial-author-info">
            <div className="testimonial-author-image">
              <img src={image.images.fallback.src} alt={`testimonial ${name}`} loading='lazy'/>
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