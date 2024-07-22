import styled from "styled-components"

const ServicesStyle = styled.section`
  .services-header {
    max-width: 100%;
    margin: auto;
    text-align: center;
    width: 704px;
    height: 100%;
  }
    h2{
    color: var(--site-primary-color);
    }
  img {
    transform: scale(1.06) translateX(0) rotate(0.01deg);
    transition: transform 0.5s cubic-bezier(0.44, 0.81, 0.45, 0.96);
  }
  .site-header-description {
    margin-top: 12px;
    line-height: 28px;
  }
  .services-lists {
    text-align: center;
    padding: 65px 0 0 0;
  }
  .service-item-wrapper > img {
    width: 75px;
    margin: auto;
  }
  .service-item-text {
    font-weight: 500;
    line-height: 18px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    display: inline-block;
    width: 100%;
    text-align: center;
  }
    .services-cards{
    width: 100%;
    overflow:hidden !important;
    }
  .service-card {
    height: 400px;
    position: relative;
    overflow: hidden;
  }
  .service-card > img {
    height: 100%;
    object-fit: cover;
    filter: contrast(0.9) brightness(0.7);
  }
  .sale-box {
    position: absolute;
    top: 12px;
    right: 14px;
    background-color: #fff;
    border-radius: 50%;
    height: 111px;
    width: 111px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }
  .service-card-content {
    position: absolute;
    bottom: 30px;
    color: #fff;
    right: 30%;
  }
  .price {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .service-card:hover.service-card > img {
    transform: scale(1.06) translateX(4px) rotate(0.01deg);
  }
  span:not([.site-title]) {
    font-size: var(--site-font-size-normal);
  }
  .swiper-button-next {
    right: 20px;
  }
  .swiper-button-next:after,
  .swiper-button-prev:after {
    font-size: 80px;
    color: #fff;
  }
   
    
  
`
export default ServicesStyle
