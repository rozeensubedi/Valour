import styled from "styled-components"
import bgImage from '../../../common/assets/images/agency/testimonial/bg-vid.jpg';

export const TestimonialWrapper = styled.div`
  .block-section {
    background-image: url(${bgImage});
    position: relative;
    padding-top: 100px !important;
    background-size: cover;
    background-repeat: no-repeat;
    width: 100%;
    height: 500px;
    color: #fff;
  }
  .block-section::before {
    opacity: 0.5;
    background: #121319;
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 1;
  }
  #testimonial {
     margin-bottom:20rem;
  }
  .container {
    max-width: 1200px;
    width: 100%;
    padding-right: 15px;
    padding-left: 15px;
    margin-right: auto;
    margin-left: auto;
    height: 250px;
    z-index: -10;
  }
  .vid-area {
    padding: 30px 15px;
    background-color: #fff;
    text-align: center;
    z-index: 2;
    max-width: 50%;
    position: absolute;
    top: 25px;
    left: 100px;
    transform: rotate(-90deg);
    line-height: 1.5;
    font-weight: 400;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-direction: row-reverse;
  }
  .vid-area:after {
    content: "";
    position: absolute;
    top: -10px;
    left: -10px;
    right: -10px;
    bottom: -10px;
    background: #fff;
    opacity: 0.2;
    z-index: -1;
  }
  .vid-area .text {
    color: #000;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    text-align: center;
  }
  .vid-area .vid-icon {
    margin-top: 50px;
    text-align: center;
    line-height: 40px;
  }
  .testimonial-box {
    position: absolute;
    width: 33%;
    padding: 80px 40px;
    margin-bottom: -120px;
    z-index: 2;
    right: 80px;
    bottom: 30px;
  }
  .testimonial-box::before {
    content: "";
    position: absolute;
    left: 0px;
    top: 0px;
    right: 0px;
    bottom: 0px;
    background: #111215;
    z-index: -1;
  }
  .testimonial-box .semi-title {
    color: #ff6809;
    font-size: 12px;
    font-weight: 300;
    text-transform: uppercase;
    letter-spacing: 4px;
    margin-bottom: 10px;
    line-height: 1.4;
  }

  .testimonial-box .testimonial-title {
    font-size: 30px;
    color: #fff;
    margin-bottom: 40px;
    line-height: 1.4;
    font-weight: 500;
  }
  .testimonial-box .testimonial-content {
    font-size: 17px;
    margin-bottom: 30px;
    padding-bottom: 30px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.5);
    color: #dad6d6;
    font-weight: 300;
    line-height: 2;
    margin: 0;
  }
  .slick-dots {
    bottom: -25px;
    position: absolute;
  }
  .slick-dots li {
    width: 7px !important;
    height: 7px;
    border-radius: 50% !important;
    border: 1px solid red;
    display: inline-block;
    margin: 0 5px;
    padding: 0;
    position: relative;
  }
  .slick-dots .slick-active {
    background: red;
  }

  .testimonial-box::after {
    content: "";
    position: absolute;
    left: -10px;
    top: -10px;
    right: -10px;
    bottom: -10px;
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

  @media (min-width: 1200px) {
    .container {
      max-width: 1000px;
    }
  }
  @media (min-width: 992px) {
    .container {
      max-width: 960px;
    }
  }
  @media (min-width: 768px) {
    .container {
      max-width: 720px;
    }
  }
  @media (min-width: 576px) {
    .container {
      max-width: 540px;
    }
  }
  .info {
    display: flex;
    gap: 20px;
    align-items: center;
  }
  .info img {
    height: 80px;
    width: 80px;
    border-radius: 100%;
    object-fit: cover;
  }
  .info-content h3 {
    font-size: 16px;
    margin-bottom: 5px;
    letter-spacing: 2px;
    text-transform: uppercase;
    line-height: 1.4;
    font-weight: 500;
  }
  .info-content p {
    font-size: 13px;
    font-weight: 300;
    text-transform: uppercase;
  }
    .modal-video{
    background-color: red;
    position: fixed;
    top: 0;
    right: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0,0,0,.5);
    z-index: 1000000;
    }
    .modal-video-inner{
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    height: 100%;
    justify-content: center;
    width: 100%;
    padding: 0 10px;
    }
    .modal-video-wrapper{
    width: 1139px;
    box-sizing: border-box;
    padding: 10px 60px;
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
    padding-bottom: 56.25%:
    background-color: #333;
    position: relative;
    }
    .modal-video-wrapper > iframe{
    height: 90%;
    left: 30px;
    position: absolute;
    top: 0;
    width: 90%;
    }
    .close-video{
    position: absolute;
    top: 20px;
    right: 0;
    background: none;
    }
`
