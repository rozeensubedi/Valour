import styled from "styled-components"
import bgImage from "../../../common/assets/images/agency/testimonial/testimonial-bg-image.webp"

export const TestimonialWrapper = styled.div`
  .site-testimonial-section {
     padding-top: 0;
     padding-bottom: 9rem;
  }
  .block-section-image {
    position: relative;
    width: 100%;
    height: 60rem;
    background-image: url(${bgImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    color: var(--site-alt-text-color);
  }
  .block-section-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgb(18 19 25 / 48%);
    z-index: 1;
  }
  .video-content-area {
    position: absolute;
    top: 3rem;
    left: 0;
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-direction: row-reverse;
    padding: 3rem 1rem;
    background-color: var(--site-bg-color);
    text-align: center;
    transform: rotate(-90deg);
    line-height: 1.5;
    z-index: 2;
  }
  .video-content-area:after {
    content: "";
    position: absolute;
    top: -1rem;
    left: -1rem;
    right: -1rem;
    bottom: -1rem;
    background: var(--site-bg-color);
    opacity: 0.2;
    z-index: -1;
  }
  .video-content-area .video-area-text {
    color: var(--site-text-color);
    font-size: var(--site-font-size-normal);
    font-weight: 700;
    text-transform: uppercase;
    text-align: center;
  }
  .video-content-area .video-icon {
    text-align: center;
    line-height: 4rem;
    cursor: pointer;
  }
  .testimonial-content-area {
    position: relative;
    width: 65%;
    margin-left: auto;
    margin-right: 1rem;
    padding: 8rem 4rem;
    margin-top: 15rem;
    z-index: 2;
  }
  .testimonial-content-area:before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background: var( --site-seconadary-bg-color);
    z-index: -1;
  }
  .testimonial-content-area .testimonial-content {
    font-size: var(--site-font-size-small);
    margin-bottom: 3rem;
    padding-bottom: 1.5rem;
    color: #dad6d6;
    font-weight: 300;
    line-height: 1.8;
  }
  .slick-dots {
    bottom: -2.5rem;
    position: absolute;
  }
  .slick-dots li {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    border: 0.1rem solid var(--site-primary-color);
    display: inline-block;
    margin: 0 0.5rem;
    padding: 0;
    position: relative;
  }
  .slick-dots .slick-active {
    background: var(--site-primary-color);
  }
  .testimonial-content-area::after {
    content: "";
    position: absolute;
    left: -1rem;
    top: -1rem;
    right: -1rem;
    bottom: -1rem;
    background: -webkit-gradient(
      linear,
      left top,
      right top,
      from(#ff6809),
      color-stop(50%, #ffc709),
      to(#ffe709)
    );
    background: -webkit-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: -o-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: linear-gradient(to right, #ff6809, #ffc709, #ffe709);
    z-index: -4;
  }
  .client-info{
    display: flex;
    gap: 2rem;
    align-items: center;
  }
  .client-info img {
    height: 8rem;
    width: 8rem;
    border-radius: 100%;
    object-fit: cover;
  }
  .client-info-content h3 {
    font-size: var(--site-font-size-normal);
    margin-bottom: 0.5rem;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    line-height: 1.4;
    font-weight: 500;
  }
  .client-info-content p {
    font-size: 1.3rem;
    font-weight: 300;
    text-transform: uppercase;
  }
  .modal-video{
    position: fixed;
    top: 0;
    right: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0,0,0,.8);
    z-index: 1000;
  }
  .modal-video-inner{
    display: flex;
    max-width: 96rem;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    justify-content: center;
  }
  .modal-video-wrapper{
    position: relative;
    display: flex;
    width: 1139px;
    height: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    padding-bottom: 56.25%:
  }
  .modal-video-wrapper > iframe{
    position: absolute;
    width: 90%;
    height: 90%;
    left: 3rem;
    top: 0;
  }
  .close-video{
    position: absolute;
    top: 2rem;
    right: 0;
    background: none;
  }
  @media only screen and (max-width: 991px) {
    .site-testimonial-section .column.column-5 {
      display: none;
    }
    .block-section-image{
      height: 100%;
      padding-top: 10rem;
      padding-bottom: 10rem;
    }
    .testimonial-content-area{
      margin-top: 0;
      width: 100%;
      margin-right: auto;
    }
    .site-testimonial-section{
     margin-bottom: 0;
    }
  } 
  @media only screen and (min-width: 992px) and (max-width: 1400px){
    .testimonial-content-area{
      width: 90%;
    }
  }
`
