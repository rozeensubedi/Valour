import styled from "styled-components"

const VideoStyle = styled.div`
  .video-section-content video {
    position: relative;
    width: 100%;
    height: 55rem;
    object-fit: cover;
  }
  .about-vacation {
    background-color: var(--site-primary-color);
    padding: 5rem 6rem 6rem;
    position: relative;
    margin-right: -26rem;
    z-index: 15;
    color: var(--site-alt-text-color);
  }
  .about-vacation:before {
    content: "";
    position: absolute;
    top: 1.5rem;
    bottom: 1.5rem;
    left: 1.5rem;
    right: 1.5rem;
    border: 0.1rem solid #ececec;
  }
  .about-vacation-list li {
    position: relative;
    padding-left: 3.5rem !important;
    color: #f7f7f7;
    font-size: var(--site-font-size-small);
    margin-bottom: 1rem !important;
  }
  .about-vacation-list li:before {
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
    .about-vacation {
      margin-right: 0;
    }
    .video-section-content video {
      height: 40rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .about-vacation {
      padding: 3rem;
    }
  }
`
export default VideoStyle
