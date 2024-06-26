import React from "react"
import Quote from '../../../common/assets/images/healthcare/testimonial/quote.svg';

import { IoIosStar, IoIosStarHalf, IoIosStarOutline  } from "react-icons/io";
import {ImageOne} from '../../../common/assets/images/global/our-team/team-1.jpg';

function TestimonialItem() {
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
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur
        mollitia incidunt accusamus et dignissimos libero, officiis cumque eaque
        aliquid distinctio obcaecati ratione ut dicta quibusdam porro autem
        maxime saepe id. Saepe modi maiores eum rem, accusantium, excepturi quia
        culpa quae a laboriosam adipisci natus vel enim. Molestiae, quia sit
        itaque sed vitae alias amet id numquam, iure ipsa explicabo adipisci?
      </p>
      <div className="testimonial-info-wrapper">
        <div className="client-info">
          <img src={ImageOne} alt="Alt Image" />
          <div className="client-info-content">
            <h3>Pelican Steve</h3>
            <p>Neurologist</p>
          </div>
        </div>
        <div className="quote-wrapper">
          <img src={Quote} alt="testimonial-quote-pic"/>
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
