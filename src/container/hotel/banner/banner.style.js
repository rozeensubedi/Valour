import styled from "styled-components"
import BannerImg from "../../../common/assets/images/hotel/banner/banner-image.webp"

const BannerStyle = styled.div`
  .site-section.site-banner-section {
    background-color: #000000;
    background-image: url(${BannerImg});
    position: relative;
    color: var(--site-alt-text-color);
    background-position: center center;
    background-size: cover;
    min-height: 84rem;
    padding: 30rem 0 18rem;
    margin-bottom: 5.5rem;
  }
  .site-section.site-banner-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
    background-image: linear-gradient(180deg, #000000 0%, #000000a3 100%);
    opacity: 0.5;
    transition: background 0.3s, border-radius 0.3s, opacity 0.3s;
  }
  .banner-section-content h1 {
    font-weight: 400;
  }
  @media only screen and (min-width: 992px) {
    .banner-section-content {
      width: 80rem;
      margin: auto;
    }
  }
  @media only screen and (min-width: 768px) and (max-width: 1200px) {
    .site-section.site-banner-section {
      margin-bottom: 13rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .site-section.site-banner-section {
      min-height: 80rem;
      padding: 20rem 0 10rem;
    }
  }
`

export default BannerStyle
