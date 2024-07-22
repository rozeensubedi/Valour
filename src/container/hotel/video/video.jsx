import React from "react"
import VideoStyle from "./video.style"

function Video() {
  return (
    <VideoStyle>
      <div className="site-section site-video-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4">
              <span className="sub-title">See travellers video</span>
              <h2 className="site-title site-title-large">
                Best Summer Vacation For The Travellers
              </h2>
              <p className="mb-50">
                Dicta sunt explicabo. Nemo enim ipsam volup tatem quia voluptas
                sit aspernaturaut odit aut fugit, sed quia.
              </p>
              <div className="about-vacation">
                <h3 className="site-title site-title-medium mb-30">
                  What are best about us
                </h3>
                <div className="column-row">
                  <div className="column column-6">
                    <ul className="about-vacation-list">
                      <li>Best beach resort</li>
                      <li>Onsen pool on the rooftop</li>
                      <li>Tea as soulful as you</li>
                    </ul>
                  </div>
                  <div className="column column-6">
                    <ul className="about-vacation-list">
                      <li>Give yourself space</li>
                      <li>Regional nature cuisine</li>
                      <li>Ski-in and ski-out</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="column column-8">
              <div className="video-section-content">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/31zcWIDCRrE?autoplay=1&controls=0&modestbranding=1&rel=0&disablekb=1&fs=0&iv_load_policy=3" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VideoStyle>
  )
}

export default Video
