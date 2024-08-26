import React from "react"
import VideoModalStyle from "./video-modal.style"

function VideoModal({videoPlaceholderText, videoPlaceholderIcon, showVideo, closeVideoIcon, onCloseClick, embedLink}) {
  return (
    <VideoModalStyle>
    <div className="video-content-area">
      <span className="video-area-text">{videoPlaceholderText}</span>
      {videoPlaceholderIcon}
    </div>
    {showVideo && (
      <div className="modal-video">
        <div className="modal-video-inner">
          <div className="modal-video-wrapper">
            <button
              aria-label="Close Video"
              onClick={onCloseClick}
              className="close-video"
            >
              {closeVideoIcon}
            </button>
            <iframe
            title="Vimeo Link"
              width="460"
              height="230"
              src={embedLink}
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              tabIndex="-1"
            ></iframe>{" "}
          </div>
        </div>
      </div>
    )}
  </VideoModalStyle>
  )
}

export default VideoModal