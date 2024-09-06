import styled from "styled-components"
import BannerShape from "../../../common/assets/images/healthcare/banner/map-bg.webp"
const BannerStyle = styled.div`
  .site-banner-section {
    position: relative;
    padding: 15rem 0 6rem;
    background-color: #ecf7ff;
  }
  .site-banner-section button > a {
    color: var(--site-alt-text-color);
  }
  .site-banner-section .column-6:first-child {
    align-self: center;
  }

  .swiper-slide-visible .banner-left-content h2,
  .swiper-slide-visible .banner-left-content .section-subtitle,
  .swiper-slide-visible .banner-left-content a {
    transform: translateY(0);
    transition: 1000ms cubic-bezier(0.08, 0.28, 0.37, 0.99);
  }
  .swiper-slide .banner-left-content {
    opacity: 0;
    overflow: hidden;
    min-height: 40rem;
  }
  .swiper-slide-visible .banner-left-content {
    opacity: 1;
  }
  .site-banner-section .swiper {
    padding-bottom: 6rem;
  }
  @media only screen and (min-width: 992px) {
    .site-banner-section: before {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 34%;
      height: 100%;
      background-color: #031d36;
      z-index: 0;
    }
    .site-banner-section: after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 34%;
      height: 100%;
      background-image: url(${BannerShape});
      background-position: top right;
      background-repeat: no-repeat;
      background-size: cover;
    }
  }
  @media only screen and (max-width: 767px) {
    .site-banner-section {
      padding: 8rem 0 5rem;
    }
  }
`
export default BannerStyle
