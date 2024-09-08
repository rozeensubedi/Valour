import styled from "styled-components"

const VideoStyle = styled.div`
  .video-section-content video {
    position: relative;
    width: 100%;
    height: 55rem;
    object-fit: cover;
  }
  .video-content-detail {
    background-color: var(--site-primary-color);
    padding: 5rem 6rem 6rem;
    position: relative;
    margin-right: -26rem;
    z-index: 15;
    color: var(--site-alt-text-color);
  }
  .video-content-detail .site-title {
    color: var(--site-alt-text-color);
  }

  .video-content-detail:before {
    content: "";
    position: absolute;
    top: 1.5rem;
    bottom: 1.5rem;
    left: 1.5rem;
    right: 1.5rem;
    border: 0.1rem solid #ececec;
  }
  .video-content-list li {
    position: relative;
    padding-left: 3.5rem !important;
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-small);
    margin-bottom: 1rem !important;
  }
  .video-content-list li:before {
    content: "";
    position: absolute;
    top: 1.5rem;
    left: 0;
    height: 0.1rem;
    width: 2rem;
    border-radius: 1rem;
    background-color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 991px) {
    .video-content-detail {
      margin-right: 0;
    }
    .video-section-content video {
      height: 40rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .video-content-detail {
      padding: 3rem;
    }
  }
`
export default VideoStyle
