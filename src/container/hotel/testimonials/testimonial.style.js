import styled from "styled-components"
import InputPlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp";

const TestimonialStyle = styled.section`
  .site-section.site-testimonial-section {
    position: relative;
    background-image: url(${InputPlaceholderLandscape});
    background-position: center center;
    background-size: cover;
    padding: 15rem 0;
    color: var(--site-alt-text-color);
    z-index: 1;
  }
    .site-testimonial-section .site-title{
        color: var(--site-alt-text-color);

    }
  .site-section.site-testimonial-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--site-secondary-bg-color);
    opacity: 0.6;
    z-index: -1;
  }
  .testimonial-left-details {
    display: flex;
    gap: 2rem;
    align-items: center;
    padding-right: 2rem;
    border-right: 0.2rem solid var(--site-bg-color);
  }
  .testimonial-content-details {
    background-color: var(--site-primary-color);
    padding: 6rem 4rem;
  }
  .testimonial-image {
    width: 30%;
  }
  .testimonial-person-detail {
    width: 70%;
    position: relative;
  }
  .testimonial-image img {
    width: 10rem;
    height: 10rem;
    object-fit: cover;
    border-radius: 50%;
  }
  .testimonial-right-details p {
    font-size: var(--site-font-size-small);
    padding-left: 2rem;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .testimonial-section-content .swiper-wrapper {
    box-sizing: inherit;
  }
  .testimonial-section-content .swiper {
    padding-bottom: 7rem;
  }
  .testimonial-section-content .swiper-pagination-bullet {
    width: 1.5rem;
    height: 1.5rem;
    background: transparent;
    border: 0.2rem solid var(--site-alt-text-color);
    opacity: 0.6;
  }
  .testimonial-section-content
    .swiper-pagination-bullet.swiper-pagination-bullet-active:after {
    width: 0.7rem;
    height: 0.7rem;
    background-color: var(--site-bg-color);
    left: 0.2rem;
    top: 0.2rem;
    opacity: 1;
    display: block;
  }
  .swiper-pagination-bullet.swiper-pagination-bullet-active {
    box-shadow: none;
    opacity: 1;
  }
  .swiper-pagination-bullet:after {
    opacity: 0;
  }
  .swiper-horizontal > .swiper-pagination-bullets,
  .swiper-pagination-bullets.swiper-pagination-horizontal {
    bottom: 15px;
    top: auto;
    left: 0;
    width: 100%;
  }
  @media only screen and (min-width: 1201px) {
    .testimonial-content-details {
      max-width: 100rem;
      margin: 0 auto;
    }
  }
  @media only screen and (max-width: 991px) {
    .testimonial-left-details {
      border-right: none;
      padding-right: 0;
      flex-direction: column;
      padding-bottom: 2rem;
    }
    .testimonial-content-details {
      text-align: center;
      padding: 3rem 2rem;
    }
    .testimonial-right-details p {
      padding-left: 0;
    }
  }
`

export default TestimonialStyle
