import React from "react"
import { FaRegCirclePlay } from "react-icons/fa6"
import "../../../common/assets/css/slick-theme.min.css"
import "../../../common/assets/css/slick.min.css"
import Slider from "react-slick"
import data from "../../../common/data/Agency/index.json"
function BlockSelection() {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1,
      }
  return (
    <div className="site-section block-section ">
    <div className="container">
      <div className="vid-area">
        <span className="text">Watch Video</span>
        <FaRegCirclePlay
          style={{ cursor: "pointer" }}
          size={40}
          color="black"
          className="video-icon"
        />
      </div>
      <div className="testimonial-box">
        <span className="semi-title">Our clients</span>
        <h2 className="testimonial-title">What Client's Say?</h2>
        <Slider {...settings}>
          {data.testimonial.map(item => {
            return (
              <div key={item.id} className="item">
                <p className="testimonial-content">{item.content}</p>
                <div className="info">
                  <img src={item.img} alt="user-image" />
                  <div className="info-content">
                    <h3>{item.name}</h3>
                    <p>{item.designation}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Slider>
        <div className="slider"></div>
      </div>
    </div>
  </div>
  )
}

export default BlockSelection