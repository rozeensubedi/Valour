import styled from "styled-components"
import BannerShape from "../../../common/assets/images/healthcare/banner/map-bg.webp"
const BannerStyle = styled.div`
  .slider-content {
    position: relative;
    width: 100%;
  }
  .site-banner-section {
    position: relative;
    padding: 15rem 0 6rem;
    background-color: #ecf7ff;
  }
  .site-banner-section button a {
    color: var(--site-alt-text-color);
  }
  .site-banner-section .column-6:first-child {
    align-self: center;
  }
  .banner-right-content img {
    width: 100%;
    height: 50rem;
    border-radius: 3rem;
    object-fit: cover;
  }
  .banner-left-content h2 {
    transform: translateY(-172px);
  }
  .banner-left-content p {
    transform: translateY(130px);
  }
  .banner-left-content button {
    transform: translateY(140px);
  }
  .swiper-slide-visible .banner-left-content h2,
  .swiper-slide-visible .banner-left-content p,
  .swiper-slide-visible .banner-left-content button {
    transform: translateY(0);
    transition: 1000ms cubic-bezier(0.08, 0.28, 0.37, 0.99);
  }
  .swiper-slide .banner-left-content {
    opacity: 0;
    overflow: hidden;
  }
  .swiper-slide-visible .banner-left-content {
    opacity: 1;
  }
  .site-banner-section .swiper {
    padding-bottom: 6rem;
  }
  @media only screen and (min-width: 992px) {
    .banner-right-content {
      padding-left: 6rem;
    }
    .banner-left-content {
      padding-right: 6rem;
    }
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
    .banner-right-content img {
      height: 40rem;
    }
    .site-banner-section {
      padding: 8rem 0 5rem;
    }
    .banner-left-content h2 {
      -webkit-line-clamp: 2;
    }
  }
`
export default BannerStyle
