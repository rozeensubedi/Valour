import styled from "styled-components"
import TestimonialBgImg from "../../../common/assets/images/travel/testimonial/testimonial-bg-image.webp"

const TestimonialStyle = styled.div`
  .site-section.site-testimonial-section {
    background-image: url(${TestimonialBgImg});
    background-position: center center;
    background-size: contain;
    margin: 6rem 0;
    position: relative;
    color: var(--site-alt-text-color);
    position: relative;
  }
  .site-section.site-testimonial-section:before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle,
      rgba(0, 185, 139, 0.9) 12%,
      rgba(220, 179, 20, 0.9) 100%,
      rgba(220, 179, 20, 1) 100%,
      rgba(0, 212, 255, 1) 100%
    );
    filter: blur(200px);
    z-index: 1;
  }
  .site-testimonial-section .section-header{
    position: relative;
    z-index: 3;
  } 
  
  .site-testimonial-section .site-title {
    color: var(--site-alt-text-color);
  }
  .testimonial-linear-gradient:before,
  .testimonial-linear-gradient:after {
    content: "";
    position: absolute;
    bottom: -18rem;
    left: 0;
    width: 40%;
    height: 80%;
    background: radial-gradient(
      circle,
      rgba(0, 185, 139, 1) 12%,
      rgba(220, 179, 20, 1) 100%,
      rgba(220, 179, 20, 1) 100%,
      rgba(0, 212, 255, 1) 100%
    );
    z-index: 1;
    filter: blur(150px);
  }
  .testimonial-linear-gradient:after {
    top: -5rem;
    bottom: auto;
    right: 0;
    left: auto;
    filter: blur(200px);
  }
  .testimonial-left-content {
    position: relative;
    margin-bottom: 5rem;
    margin-right: 2rem;
    margin-left: 2rem;
  }
  .testimonial-left-content:before {
    content: "";
    z-index: -1;
    bottom: 0;
    right: 0;
    width: 0%;
    height: 100%;
    position: absolute;
    border-radius: 2rem;
    background-color: #8fced6;
  }
  .testimonial-left-content:after {
    content: "";
    z-index: -2;
    bottom: -3rem;
    left: -1rem;
    right: auto;
    width: 0;
    height: 100%;
    position: absolute;
    border-radius: 2rem;
    background-color: rgba(143, 206, 214, 0.4);
  }
  .swiper-slide-active .testimonial-left-content:before {
    width: 95%;
    transition: all 900ms ease;
    transition-delay: 100ms;
  }
  .swiper-slide-active .testimonial-left-content:after {
    width: 95%;
    transition: all 900ms ease;
    transition-delay: 100ms;
  }
  .testimonial-content-image img {
    width: 100%;
    height: 40rem;
    object-fit: cover;
  }
  .testimonial-content-image {
    margin: 0 -5rem;
    opacity: 0;
    visibility: hidden;
    -webkit-transform: translateX(-30px);
    transform: translateX(-30px);
  }
  .swiper-slide-active .testimonial-content-image {
    opacity: 1;
    visibility: visible;
    -webkit-transform: translateX(0px);
    transform: translateX(0px);
    -webkit-transition: all 1000ms ease;
    transition: all 1000ms ease;
    -webkit-transition-delay: 500ms;
    transition-delay: 500ms;
  }
  .testimonial-right-content {
    opacity: 0;
    padding-left: 2rem;
    visibility: hidden;
    -webkit-transform: translateY(20px);
    transform: translateY(20px);
  }
  .swiper-slide-active .testimonial-right-content {
    opacity: 1;
    visibility: visible;
    -webkit-transform: translateY(0px);
    transform: translateY(0px);
    -webkit-transition: all 700ms ease;
    transition: all 700ms ease;
    -webkit-transition-delay: 300ms;
    transition-delay: 300ms;
  }
  .testimonial-right-content p {
    font-size: 2rem;
    font-weight: 400;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .star-icon ul {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    color: #ffa11a;
  }
  .testimonial-author-info {
    display: flex;
    gap: 2rem;
    align-items: center;
    margin-top: 2rem;
  }
  .testimonial-author-image {
    width: 7rem;
    height: 7rem;
    overflow: hidden;
    border-radius: 100%;
    border: 1.5px solid var(--site-secondary-color);
  }
  .testimonial-author-image img {
    height: 100%;
    object-fit: cover;
    border-radius: 100%;
    border: 0.4rem solid var(--site-secondary-bg-color);
  }
  @media only screen and (min-width: 992px) {
    .testimonial-right-content p {
      padding-right: 5rem;
    }
  }
`

export default TestimonialStyle
