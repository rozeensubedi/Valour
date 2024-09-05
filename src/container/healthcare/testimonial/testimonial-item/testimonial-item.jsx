import React, { Fragment, useEffect, useState } from "react"

import { IoIosStar, IoIosStarHalf, IoIosStarOutline } from "react-icons/io"
import TestimonialItemStyle from "./testimonial-item.style"
import { GatsbyImage } from "gatsby-plugin-image"

function TestimonialItem(
  { stars, content, image, name, imageQuote, designation, animationAttribute },
  index
) {
  const [starArray, setStarArray] = useState([])
  useEffect(() => {
    let newStars = []
    let floatStar = parseFloat(stars)
    for (let i = 1; i <= 5; i++) {
      if (i <= floatStar) {
        newStars.push(<IoIosStar size={25} color="#FFB539" />)
      } else if (i > floatStar) {
        if (i - floatStar < 1) {
          newStars.push(<IoIosStarHalf size={25} color="#FFB539" />)
        } else {
          newStars.push(<IoIosStarOutline size={25} color="#FFB539" />)
        }
      }
    }
    setStarArray(newStars)
  }, [stars])

  return (
    <TestimonialItemStyle data-aos={animationAttribute}>
      <div className="testimonial-content-detail" >
        <div className="review-stars mb-20">
          {starArray && starArray.map((starItem, idx) => {
            return <Fragment key={`testimonial-starArray-${idx}`}>{starItem}</Fragment>
          })}
        </div>
        <p className="review-text">{content}</p>
        <div className="testimonial-info-wrapper">
          <div className="client-info">
            {/* <GatsbyImage image={image} alt="Testimonial Item" /> */}
            <img src={image} alt="TestimonialImage" loading="lazy"/>
            <div className="client-info-content">
              <h3 className="site-title site-title-medium">{name}</h3>
              <p>{designation}</p>
            </div>
          </div>
          <div className="quote-wrapper">
            <img src={imageQuote} alt="testimonial-quote" />
          </div>
        </div>
      </div>
    </TestimonialItemStyle>
  )
}

export default TestimonialItem
