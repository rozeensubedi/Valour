import React, { useState } from "react"
import { IoPlayCircleOutline } from "react-icons/io5"
import "../../../common/assets/css/slick-theme.min.css"
import "../../../common/assets/css/slick.min.css"
import { RxCross1 } from "react-icons/rx"
import VideoModal from "./video-modal/video-modal"
import TestimonialContent from "./testimonial-content/testimonial-content"
function BlockSelection({ testimonials }) {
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
        <VideoModal 
          videoPlaceholderText="WatchVideo"
          videoPlaceholderIcon={ <IoPlayCircleOutline
            onClick={() => {
              setShowVideo(true)
            }}
            style={{ cursor: "pointer" }}
            size={35}
            color="black"
            className="video-icon"
            aria-label="Play Video"
          />}
          showVideo={showVideo}
          closeVideoIcon={<RxCross1 size={20} />}
          onCloseClick={()=>{
            setShowVideo(false)

          }}
          embedLink="//player.vimeo.com/video/127203262?api=false&amp;autopause=true&amp;autoplay=true&amp;byline=true&amp;loop=false&amp;portrait=true&amp;title=true&amp;xhtml=false"
          />
        </div>
          <div className="column column-7 column-sm-12">
            <TestimonialContent
            testimonialsList={testimonials}
            testimonialSettings ={settings}
            />

          </div>
        </div>
      </div>
    </div>
  )
}

export default BlockSelection
