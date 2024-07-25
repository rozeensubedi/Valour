import styled from "styled-components"
import IconsImage from "../../../common/assets/images/agency/pattern/pattern.webp"

export const BannerStyle = styled.div`
  .site-section.site-banner-section{
    padding: 0;
  }
  .site-banner-section .swiper-button-prev,
  .site-banner-section .swiper-button-next {
    width: 6rem;
    height: 6rem;
    border: 0.3rem solid #fff;
    border-radius: 50%;
    z-index: 20;
    opacity: 0;
    transition: all 400ms ease-in-out;
  }
  .site-banner-section:hover .swiper-button-prev,
  .site-banner-section:hover .swiper-button-next {
    opacity: 1;
  }
  .swiper-button-prev:after,
  .swiper-button-next:after {
    color: #fff;
    font-weight: 800;
  }
  .site-banner-section .swiper:after {
    content: "";
    position: absolute;
    top: -6rem;
    right: 0;
    width: 50rem;
    height: 68rem;
    background-image: url(${IconsImage});
    background-size: cover;
    background-position: top right;
    background-repeat: no-repeat;
    opacity: 0.4;
    z-index: 1;
    -webkit-animation: bounce-x 10s infinite linear;
    animation: bounce-x 10s infinite linear;
  }
 
  @media only screen and (max-width: 991px) {
    .site-banner-section .swiper:after {
      background-image: none;
    }
  }
  @keyframes bounce-x {
    0% {
      -webkit-transform: translateX(0);
      transform: translateX(0);
    }
    50% {
      -webkit-transform: translateX(30px);
      transform: translateX(30px);
    }
    100% {
      -webkit-transform: translateX(0);
      transform: translateX(0);
    }
  }
`
