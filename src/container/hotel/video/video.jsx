import React from "react"
import VideoStyle from "./video.style"
import VideoOne from "../../../common/assets/images/hotel/video/video-one.mp4"

function Video() {
  return (
    <VideoStyle>
      <div className="site-section site-video-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-12 mb-sm-30">
              <header className="section-header">
                <span className="sub-title">Watch Traveler Experiences</span>
                <h2 className="site-title site-title-big">
                The Ultimate Summer Getaway
                </h2>
                <div className="section-subtitle">
                Discover why our guests return year after year. From stunning beaches to unforgettable dining, experience the magic of a perfect vacation.

                </div>
              </header>
              <div className="video-content-detail">
                <h3 className="site-title site-title-medium mb-30">
                Why Choose Us?
                </h3>
                <div className="column-row">
                  <div className="column column-6 column-xs-12">
                    <ul className="video-content-list">
                    <li>Luxury beach resort</li>
          <li>Rooftop onsen pool</li>
          <li>Tranquil tea lounge</li>
                    </ul>
                  </div>
                  <div className="column column-6 column-xs-12">
                    <ul className="video-content-list">
                    <li>Spacious accommodations</li>
          <li>Regional gourmet cuisine</li>
          <li>Ski-in, ski-out access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-8 column-sm-12">
              <div className="video-section-content">
                <video
                  autoPlay
                  loop
                  muted
                  preload="metadata"
                  aria-label="Video showcasing summer vacation at our resort"
                  aria-live="polite"
                >
                  <source src={VideoOne} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VideoStyle>
  )
}

export default Video
