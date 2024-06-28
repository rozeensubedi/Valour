import React from "react"
import Quote from '../../../common/assets/images/healthcare/testimonial/quote.svg';

import { IoIosStar, IoIosStarHalf, IoIosStarOutline  } from "react-icons/io";
import {ImageOne} from '../../../common/assets/images/global/our-team/team-1.jpg';

function TestimonialItem({stars, content, image, name, imageQuote, designation}, index) {
  return (
    <div className="testimonial-item">
      <div className="review-stars">
        
        <IoIosStar size={25} color="#FFB539" />
        <IoIosStar size={25} color="#FFB539" />
        <IoIosStar size={25} color="#FFB539" />
        <IoIosStarHalf size={25} color="#FFB539" />
        <IoIosStarOutline size={25} color="#FFB539" />
      </div>
      <p className="review-text">
        {content}
      </p>
      <div className="testimonial-info-wrapper">
        <div className="client-info">
          <img src={image} alt="Alt Image" />
          <div className="client-info-content">
            <h3>{name}</h3>
            <p>{designation}</p>
          </div>
        </div>
        <div className="quote-wrapper">
          <img src={imageQuote} alt="testimonial-quote-pic"/>
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
