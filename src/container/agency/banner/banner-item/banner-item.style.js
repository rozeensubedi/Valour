import styled from "styled-components";

const BannerItemStyle = styled.div`
  .slider-image {
    position: relative;
  }
     .slider-image img {
    width: 100%;
    height: 80rem;
    object-fit: cover;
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
    opacity: 0.8;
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
  .banner-button {
    padding: 2rem 4rem;
  }
  .slider-details .site-title {
    position: relative;
    padding-left: 4.5rem;
  }
  .slider-details .site-title:before {
    background-color: #fff;
    content: "";
    position: absolute;
    width: 5px;
    height: calc(100% - 35px);
    left: 0;
    top: 18px;
  }
  .slider-details span {
    color: var(--site-primary-color);
  }
  .slider-details .sub-title:before {
    position: absolute;
    left: 30px;
    top: 50%;
    margin-top: -1px;
    height: 2px;
    width: 40px;
    background-color: var(--site-primary-color);
    content: "";
  }
  .slider-details p {
    line-height: 2;
  }

  .slider-details .sub-title {
    position: relative;
    display: inline-block;
    line-height: 30px;
    padding: 7px 30px;
    padding-left: 80px;
    font-size: 14px;
    color: #ffffff;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    background-color: rgba(255, 255, 255, 0.1);
  }
     @media only screen and (max-width: 600px) {
    .slider-image img {
      height: 70rem;
    }
  }
`;

export default BannerItemStyle;