import styled from "styled-components"
import InputPlaceholderSquare from "../../../common/assets/images/placeholder-square.webp";

const ServicesStyle = styled.section`
  .site-section.site-service-section {
    position: relative;
    background-image: url(${InputPlaceholderSquare});
    background-position: bottom center;
    background-size: cover;
    margin-top: 0;
    padding: 10rem 0;
    height: 100rem;
    margin-bottom: 45rem;
    z-index: 1;
  }
  .site-section.site-service-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #000000;
    opacity: 0.6;
    z-index: -1;
  }
  .site-service-section .section-header , .section-header  .site-title {
    color: var(--site-alt-text-color);
  }
  .service-items-list {
    padding: 0 15rem;
  }
  .service-items-list ul {
    position: relative;
    display: flex;
    gap: 3rem;
    align-items: center;
    justify-content: space-between;
    z-index: 2;
  }
  .site-service-section .header-wrapper {
    position: relative;
    color: var(--site-alt-text-color);
    z-index: 1;
  }
  .service-content-details .button {
    text-transform: uppercase;
    border: none;
    color: var(--site-text-color);
    border-bottom: 0.1rem solid #000;
    font-weight: 500;
    padding: 1rem 2rem;
    background-color: transparent;
    display: inline-block;
  }
  .site-service-section .icons {
    display: block;
  }
  .services-section-content .swiper {
    padding-top: 2rem;
    padding-left: 2rem;
  }
  .services-section-content {
    position: absolute;
    bottom: -43rem;
  }
  .service-content-details:hover.service-content-image:before {
    transform: translate(0, 0);
    width: calc(100% - 30px);
    height: calc(100% - 30px);
    margin: 5px;
    top: 1rem;
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
  @media only screen and (min-width: 1101px) {
    .services-section-content .swiper-slide-next .service-content-details {
      margin-top: 5rem;
    }
  }
  @media only screen and (max-width: 1200px) {
    .service-items-list {
      padding: 0 10rem;
    }
  }
  @media only screen and (max-width: 991px) {
    .service-items-list {
      padding: 0 2rem;
    }
    .service-items-list ul {
      gap: 2rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .service-items-list li {
      -ms-flex: 0 0 33.333333%;
      flex: 0 0 33.333333%;
      max-width: 33.333333%;
    }
    .services-section-content {
      position: absolute;
      bottom: -35rem;
    }
    .service-items-list {
      display: none;
    }
  }
  @media only screen and (max-width: 567px) {
    .services-section-content .swiper-slide-active .service-content-details {
      margin-top: 5rem;
    }
  }
`
export default ServicesStyle
