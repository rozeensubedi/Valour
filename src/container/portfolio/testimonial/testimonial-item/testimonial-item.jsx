import React from "react"
import { socialIcons } from "../../../../common/data/social-icons"
import { BiSolidQuoteRight } from "react-icons/bi"

function TestimonialItem({image, alt, stars, description, name, designation, index}) {
  return (
    <div className="testimonial-section-content">
      <div className="column-row">
        <div className="column column-5 column-sm-12 mb-sm-30">
          <div className="testimonial-left-content">
            <div className="testimonial-content-image">
              <img src={image.images.fallback.src} alt={alt} />
            </div>
          </div>
        </div>
        <div className="column column-7 column-sm-12">
          <div className="testimonial-right-content">
            <div className="testimonial-top-content">
              <ul className="rating-stars">
                {stars &&
                  stars.map((starItem, index) => {
                    const Icon = socialIcons[starItem]
                    return (
                      <Icon
                        key={`${starItem}-${index}`}
                        size={20}
                        color="#FFAE00"
                      />
                    )
                  })}
              </ul>
              <span>
                <BiSolidQuoteRight size={90} color="#d4cce4" />
              </span>
            </div>
            <p>{description}</p>
            <div className="testimonial-bottom-content">
              <div className="client-name-detail">
                <h3 className="site-title site-title-small">{name}</h3>
                <span>{designation}</span>
              </div>
              <span className="slider-number">0{index + 1}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
