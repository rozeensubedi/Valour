import React from "react"

function TestimonialItem({image, date, name, content}) {
  return (
    <div className="testimonial-content-details">
      <div className="column-row">
        <div className="column column-5 column-md-6 column-sm-12">
          <div className="testimonial-left-details">
            <div className="testimonial-image">
            {/* <GatsbyImage
                image={image}
                alt={`${name}'s testimonial`}
                loading="lazy"
              /> */}
              <img src={image.images.fallback.src} alt={`${name}'s testimonial`} />
            </div>
            <div className="testimonial-person-detail">
              <h3 className="site-title site-title-medium">{name}</h3>
              <span>{date}</span>
            </div>
          </div>
        </div>
        <div className="column column-7 column-md-6 column-sm-12">
          <div className="testimonial-right-details">
            <p>
             {content}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
