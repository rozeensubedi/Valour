import styled from "styled-components"

const TestimonialStyle = styled.section`

  .swiper{
    height: 200px;
  }
    .swiper-slide{
    height: 80%;
    }
  text-align: center;
  padding: 4rem 0;
 
    .swiper-slide{
        border-radius: 10px;
    color: #fff;
    background: #5e5e5e;

    }
  .swiper-item {
    padding: 45px;
  }
  .column-row {
    align-items: center;
  }
  img {
    height: 80px;
    width: 80px;
    object-fit: cover;
    border-radius: 100%;
  }
  .image-wrapper {
    border-right: 1px solid rgba(255, 255, 255, 0.3);;
  }
  .swiper-item h4{
    font-weight: 500;
    letter-spacing: -0.03em;
    line-height: 2;
  }
    .swiper-button-next, .swiper-button-prev{
        display: none;
    }
    small{
    display: block;
    color" #fff;
    margin-top: 3px;
    }
    .testimonial-content{
        padding-left: 30px;
        font-size: var(--site-font-size-big);
        text-align: left;
        font-style: italic;
    }
        .swiper-pagination{
            bottom: -35px !important;
        }
  .swiper-pagination{
  margin-top: 20px !important;
  width: 100%;
  position: static;
  text-align: center;
  transform: translateY(-50%);
  }
  .swiper-pagination-bullet{
    zoom: 1;
    margin: 0 5px;
    position: relative;
    width:16px;
    height: 16px;
    background: 0 0 !important;
    transition: 0.3s;
    border: 2px solid #333;   
  }
    .swiper-pagination-bullet:after{
    content: "";
    background: #fff;
    border-radius: 50%;
    width: 8px;
    height: 8px;
    position: absolute;
    left: 50%;
    top:50%;
    margin-top: -4px;
    margin-left: -4px;
    opacity: 0;
    visibility: hidden;
    transform: scale(0);
    transition: 0.3s ease-in-out;
    }
  .swiper-pagination-bullet-active{
    background: 0 0 !important;
    border: 2px solid #fff;
    transition: 0.3s ease-in-out;
  }
    .swiper-pagination-bullet-active:after{
      transform: scale(1);
      opacity: 1;
      visibility: visible;

    }
`

export default TestimonialStyle
