import React, { useEffect, useState } from "react"
import Quote from "../../../common/assets/images/healthcare/testimonial/quote.svg"

import { IoIosStar, IoIosStarHalf, IoIosStarOutline } from "react-icons/io"
import { ImageOne } from "../../../common/assets/images/global/our-team/team-1.jpg"

function TestimonialItem(
  { stars, content, image, name, imageQuote, designation },
  index
) {

  const [starArray, setStarArray] = useState([]);
  useEffect(() => {
    let newStars = []
    let floatStar = parseFloat(stars)
    for (let i = 1; i <= 5; i++) {
      if (i <= floatStar) {
        newStars.push(<IoIosStar size={25} color="#FFB539" />)
      } else if (i > floatStar) {
        if (i - floatStar < 1) {
          newStars.push(<IoIosStarHalf size={25} color="#FFB539" />)
        }else {
          newStars.push(<IoIosStarOutline size={25} color="#FFB539" />
          )

        }
      }
    }
    setStarArray(newStars);
  }, [stars])

  return (
    <div className="testimonial-item">
      <div className="review-stars">
        {starArray.map((starItem)=>{
            return <>{starItem}</>
        })}
       
      </div>
      <p className="review-text">{content}</p>
      <div className="testimonial-info-wrapper">
        <div className="client-info">
          <img src={ImageOne} alt="Alt Image" />
          <div className="client-info-content">
            <h3>{name}</h3>
            <p>{designation}</p>
          </div>
        </div>
        <div className="quote-wrapper">
          <img src={imageQuote} alt="testimonial-quote-pic" />
        </div>
      </div>
    </div>
  )
}

export default TestimonialItem
