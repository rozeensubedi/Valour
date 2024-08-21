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
                <span className="sub-title">See travellers video</span>
                <h2 className="site-title site-title-big">
                  Best Summer Vacation For The Travellers
                </h2>
                <div className="section-subtitle">
                  Dicta sunt explicabo. Nemo enim ipsam volup tatem quia
                  voluptas sit aspernaturaut odit aut fugit, sed quia.
                </div>
              </header>
              <div className="video-content-detail">
                <h3 className="site-title site-title-medium mb-30">
                  What are best about us
                </h3>
                <div className="column-row">
                  <div className="column column-6 column-xs-12">
                    <ul className="video-content-list">
                      <li>Best beach resort</li>
                      <li>Onsen pool on the rooftop</li>
                      <li>Tea as soulful as you</li>
                    </ul>
                  </div>
                  <div className="column column-6 column-xs-12">
                    <ul className="video-content-list">
                      <li>Give yourself space</li>
                      <li>Regional nature cuisine</li>
                      <li>Ski-in and ski-out</li>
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
