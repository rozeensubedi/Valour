import styled from "styled-components"

const BannerStyle = styled.div`
  .site-section.site-banner-section {
    padding-top: 0;
  }
  .banner-sub-title {
    box-shadow: 0 10px 20px rgba(10, 10, 10, 0.05);
    -moz-box-shadow: 0 10px 20px rgba(10, 10, 10, 0.05);
    -webkit-box-shadow: 0 10px 20px rgba(10, 10, 10, 0.05);
    display: inline-block;
    padding: 0.6rem 2rem;
    background-color: var(--site-bg-color);
    border-radius: 3rem;
    color: var(--site-secondary-color);
    margin-bottom: 2rem;
  }
  .site-banner-section h2 span {
    color: var(--site-primary-color);
  }
  .swiper-banner-section .swiper {
    padding-bottom: 5rem;
  }
  .site-banner-section .column-4 {
    align-self: center;
  }
  .banner-image img {
    width: 100%;
    height: 65rem;
    object-fit: cover;
  }
  .banner-content-detail {
    position: absolute;
    bottom: 0;
    left: 0;
    padding: 4rem 3rem;
    color: var(--site-alt-text-color);
    transform: rotate(180deg) translateY(-1px);
    writing-mode: vertical-rl;
    text-align: start;
    width: 100%;
  }
  .swiper-slide.swiper-slide-active .banner-content-detail {
    transform: none;
    writing-mode: horizontal-tb;
  }
  .banner-image {
    position: relative;
    border-radius: 2rem;
    overflow: hidden;
  }
  .banner-image:before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: -moz-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -ms-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -o-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -webkit-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -webkit-gradient(
      linear,
      center top,
      center bottom,
      from(transparent),
      to(rgba(0, 0, 0, 0.9))
    );
    background-image: linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
  }
  @media only screen and (max-width: 900px) {
    .banner-image img {
      height: 55rem;
    }
    .site-section.site-banner-section{
      padding-top: 5rem;
    }
    
  }
  @media only screen and (min-width: 1401px) {
    .swiper-slide {
      width: 13.4rem !important;
      border-radius: 2rem;
    }
    .swiper-slide.swiper-slide-active {
      width: 55rem !important;
    }
    .swiper-slide.swiper-slide-prev {
      margin-right: 15.8rem !important;
    }
  }
`

export default BannerStyle
