import styled from "styled-components"

export const BannerStyle = styled.div`
  width: 100%;
  .slider-image {
    position: relative;
  }
  .slider-image:before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    bottom: 0;
    right: 0;
    pointer-events: none;
    background: -webkit-gradient(
      linear,
      left top,
      left bottom,
      color-stop(60%, rgba(1, 20, 37, 0.9490196078)),
      to(rgba(1, 20, 37, 0.6117647059))
    );
    background: linear-gradient(
      rgba(1, 20, 37, 0.9490196078) 60%,
      rgba(1, 20, 37, 0.6117647059) 100%
    );
    opacity: 0.9;
    z-index: 1;
  }
  .slider-details {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    color: #fff;
    z-index: 12;
  }
`
