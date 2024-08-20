import styled from "styled-components"

const BannerItemStyle = styled.div`
  .banner-section-content .banner-content-image,
  .banner-section-content .banner-content-image img {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
  }
  .banner-section-content .banner-content-image img {
    object-fit: cover;
  }
  .banner-content-image:before {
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
  .banner-content-detail {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    color: var(--site-alt-text-color);
    z-index: 12;
  }
  .banner-content-detail span {
    color: var(--site-secondary-color);
  }
  .banner-content-detail .sub-title {
    position: relative;
    display: inline-block;
    padding: 0.7rem 3rem;
    padding-left: 8rem;
    font-size: 14px;
    color: var(--site-alt-text-color);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    background-color: rgba(255, 255, 255, 0.1);
  }
  .banner-content-detail .sub-title:before {
    content: "";
    position: absolute;
    left: 3rem;
    top: 50%;
    margin-top: -0.1rem;
    height: 0.2rem;
    width: 4rem;
    background-color: var(--site-secondary-color);
  }
  .banner-content-detail .site-title {
    position: relative;
    padding-left: 4.5rem;
  }
  .banner-content-detail .site-title:before {
    background-color: var(--site-bg-color);
    content: "";
    position: absolute;
    width: 0.5rem;
    height: calc(100% - 3.5rem);
    left: 0;
    top: 1.8rem;
  }
`

export default BannerItemStyle
