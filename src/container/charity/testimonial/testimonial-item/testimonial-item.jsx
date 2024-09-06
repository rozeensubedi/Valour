import React from "react"
import { FaStar } from "react-icons/fa"

function TestimonialItem({title, description, authorImage, name, designation}) {
  return (
    <div className="testimonial-content-detail">
      <div className="testimonial-rate mb-10">
        <ul>
          <li>
            <FaStar size={20} color="var(--site-primary-color)" />
          </li>
          <li>
            <FaStar size={20} color="var(--site-primary-color)" />
          </li>
          <li>
            <FaStar size={20} color="var(--site-primary-color)" />
          </li>
          <li>
            <FaStar size={20} color="var(--site-primary-color)" />
          </li>
          <li>
            <FaStar size={20} color="var(--site-primary-color)" />
          </li>
        </ul>
      </div>
      <h3 className="site-title site-title-medium">{title}</h3>
      <p>{description}</p>
      <div className="testimonial-author-content">
        <div className="testimonial-author-image">
        <img src={authorImage.images.fallback.src} alt={`${name}'s portrait`} loading="lazy"/> {/* More descriptive alt text */}
        </div>
        <div className="testimonial-author-detail">
          <h4 className="site-title site-title-small">{name}</h4>
          <span>{designation}</span>
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
