import styled from "styled-components"
import ServicebgImg from "../../../common/assets/images/hotel/service/service-bg.webp"

const ServicesStyle = styled.section`
  .site-section.site-service-section {
    position: relative;
    background-image: url(${ServicebgImg});
    background-position: bottom center;
    background-size: cover;
    margin-top: 0px;
    padding: 10rem 0;
    height: 100rem;
    margin-bottom: 45rem;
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
  .site-service-section .icons {
    display: block;
  }
  .service-content-image img {
    width: 100%;
    height: 60rem;
    object-fit: cover;
  }
  .service-content-image {
    position: relative;
  }
  .services-section-content .swiper {
    padding-top: 2rem;
    padding-left: 2rem;
  }
  .service-content-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: 0.1rem solid var(--site-primary-color);
    transform: translate(-10px, -10px);
    transition: all 0.3s;
  }
  .service-content-details:hover .service-content-image:before {
    transform: translate(0, 0);
    width: calc(100% - 30px);
    height: calc(100% - 30px);
    margin: 5px;
    top: 1rem;
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
  }
  .services-section-content {
    position: absolute;
    bottom: -43rem;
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
    .service-items-list ul {
      flex-wrap: wrap;
      gap: 0;
      row-gap: 2rem;
      text-align: center;
    }
  }
  @media only screen and (max-width: 567px) {
    .services-section-content .swiper-slide-active .service-content-details {
      margin-top: 5rem;
    }
  }
`
export default ServicesStyle
