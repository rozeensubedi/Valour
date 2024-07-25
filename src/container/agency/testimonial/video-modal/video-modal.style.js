import styled from "styled-components";

const VideoModalStyle = styled.div`
  .video-content-area {
    position: absolute;
    top: 3rem;
    left: 0;
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-direction: row-reverse;
    padding: 3rem 1rem;
    background-color: var(--site-bg-color);
    text-align: center;
    transform: rotate(-90deg);
    line-height: 1.5;
    z-index: 2;
  }
      .video-content-area:after {
    content: "";
    position: absolute;
    top: -1rem;
    left: -1rem;
    right: -1rem;
    bottom: -1rem;
    background: var(--site-bg-color);
    opacity: 0.2;
    z-index: -1;
  }
  .video-content-area .video-area-text {
    color: var(--site-text-color);
    font-size: var(--site-font-size-normal);
    font-weight: 700;
    text-transform: uppercase;
    text-align: center;
  }
  .video-content-area .video-icon {
    text-align: center;
    line-height: 4rem;
    cursor: pointer;
  }
    .modal-video{
    position: fixed;
    top: 0;
    right: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0,0,0,.8);
    z-index: 1000;
  }
  .modal-video-inner{
    display: flex;
    max-width: 96rem;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    justify-content: center;
  }
  .modal-video-wrapper{
    position: relative;
    display: flex;
    width: 1139px;
    height: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    padding-bottom: 56.25%:
  }
  .modal-video-wrapper > iframe{
    position: absolute;
    width: 90%;
    height: 90%;
    left: 3rem;
    top: 0;
  }
  .close-video{
    position: absolute;
    top: 2rem;
    right: 0;
    background: none;
  }
`;

export default VideoModalStyle;