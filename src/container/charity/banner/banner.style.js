import styled from "styled-components";

const BannerStyle = styled.section`
  .site-section.site-banner-section {
    padding: 0;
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
  .banner-content-detail .site-title {
    color: var(--site-alt-text-color);
  }
  .banner-button-list{
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
  }
  .banner-button-list .button {
    border-width: 0.2rem;
  }
  .banner-button-list .button-outline:not(:hover) {
    border-color: var(--site-primary-color);
  }
`

export default BannerStyle