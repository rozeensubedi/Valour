import styled from "styled-components";

const BannerStyle = styled.section`
  .site-section.site-banner-section {
    padding: 0 !important;
  }
  .banner-swiper-wrapper {
    height: 82rem;
    position: relative;
  }
  .banner-swiper-wrapper .swiper {
    width: 100%;
    height: 100%;
  }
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
    background: rgba(0, 0, 0, 0.6);
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    z-index: 1;
  }
  .banner-content-detail {
    position: absolute;
    top: 50%;
    left: 50%;
    right: 0;
    transform: translate(-50%, -50%);
    width: 100%;
    color: var(--site-alt-text-color);
    z-index: 10;
    text-align: center;
    box-sizing: border-box;
  }
  .site-button:last-child:hover {
    border-color: var(--site-secondary-color);
  }
  .site-button:last-child {
    baclground: transparent;
    background: none;
    border: 0.2rem solid var(--site-primary-color);
  }
  @media only screen and (min-width: 1200px) {
    .banner-content-detail .wrapper {
      padding: 0 15rem;
    }
  }
`

export default BannerStyle