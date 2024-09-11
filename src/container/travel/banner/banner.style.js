import styled from "styled-components"

const BannerStyle = styled.div`
  .site-section.site-banner-section {
    padding-top: 0;
  }
  .banner-content-detail .site-title {
    color: var(--site-alt-text-color);
    margin: 0 1rem;
  }
  .swiper-slide.swiper-slide-prev .banner-content-detail .site-title {
    margin: 0;
  }
  .banner-sub-title {
    background-color: var(--site-secondary-bg-color);
    border-radius: 2rem;
    box-shadow: 0 10px 20px rgba(10, 10, 10, 0.06);
    color: var(--site-secondary-color);
    display: inline-block;
    margin-bottom: 2rem;
    padding: 0.6rem 2rem;
  }
  .site-banner-section h2 span {
    color: var(--site-primary-color);
  }
  .site-banner-section .column-4 {
    align-self: center;
  }
  .banner-content-image {
    position: relative;
    border-radius: 2rem;
    overflow: hidden;
  }
  .banner-content-image img {
    width: 100%;
    height: 65rem;
    object-fit: cover;
  }
  .banner-content-image:before {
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
  .banner-section-swiper .swiper {
    padding-bottom: 5rem;
  }
  .swiper-slide.swiper-slide-prev .banner-content-detail {
    transform: none;
    writing-mode: horizontal-tb;
  }
  @media only screen and (max-width: 991px) {
    .banner-content-image img {
      height: 55rem;
    }
    .site-section.site-banner-section {
      padding-top: 5rem;
    }
    .swiper-slide.swiper-slide-active .banner-content-detail {
      transform: none;
      writing-mode: horizontal-tb;
      margin: 0;
    }
    .swiper-slide.swiper-slide-active .banner-content-detail .site-title {
      margin: 0;
    }
    .section-header .site-title{
      font-size: 6rem;
    }
  }
  @media only screen and (min-width: 1501px) {
    .swiper-slide {
      border-radius: 2rem;
    }
    .swiper-slide.swiper-slide-active,
    .swiper-slide.swiper-slide-next {
      width: 17rem !important;
    }
    .swiper-slide.swiper-slide-prev {
      width: 50rem !important;
    }
  }
`

export default BannerStyle
