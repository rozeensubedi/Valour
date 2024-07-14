import React, { useState } from "react"
import { IoPlayCircleOutline } from "react-icons/io5"
import "../../../common/assets/css/slick-theme.min.css"
import "../../../common/assets/css/slick.min.css"
import Slider from "react-slick"
import { RxCross1 } from "react-icons/rx"
function BlockSelection({testimonials}) {
  const [showVideo, setShowVideo] = useState(false)

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  }
  return (
    <div className="block-section-image">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-5">
            <div className="video-content-area">
              <span className="video-area-text">Watch Video</span>
              <IoPlayCircleOutline
                onClick={() => {
                  setShowVideo(true)
                }}
                style={{ cursor: "pointer" }}
                size={35}
                color="black"
                className="video-icon"
                aria-label="Play Video"
              />
            </div>
            {showVideo && (
              <div className="modal-video">
                <div className="modal-video-inner">
                  <div className="modal-video-wrapper">
                    <button
                      aria-label="Close Video"
                      onClick={() => {
                        setShowVideo(false)
                      }}
                      className="close-video"
                    >
                      <RxCross1 size={20} />
                    </button>
                    <iframe
                      width="460"
                      height="230"
                      src="//player.vimeo.com/video/127203262?api=false&amp;autopause=true&amp;autoplay=true&amp;byline=true&amp;loop=false&amp;portrait=true&amp;title=true&amp;xhtml=false"
                      frameBorder="0"
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      tabIndex="-1"
                    ></iframe>{" "}
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="column column-7 column-sm-12">
            <div className="testimonial-content-area">
              <span className="sub-title">Our clients</span>
              <h2 className="site-title site-title-mebium mb-30">
                What Client's Say?
              </h2>
              <Slider {...settings}>
                {testimonials.map(item => {
                  return (
                    <div key={`testimonials${item.id}`} className="item">
                      <p className="testimonial-content">{item.content}</p>
                      <div className="client-info">
                        <img src={item.img} alt={`${item.name}'s photo`} loading="lazy"/>
                        <div className="client-info-content">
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
      </div>
    </div>
  )
}

export default BlockSelection
