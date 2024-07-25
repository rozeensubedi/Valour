import styled from "styled-components";

const BannerItemStyle = styled.div`
  .slider-content {
    position: relative;
    width: 100%;
  }
 .banner-right-content img {
    width: 100%;
    height: 50rem;
    border-radius: 3rem;
    object-fit: cover;
  }
      .banner-left-content h2 {
    transform: translateY(-172px);
  }
  .banner-left-content p {
    transform: translateY(130px);
  }
  .banner-left-content button {
    transform: translateY(140px);
  }
    @media only screen and (min-width: 992px) {
    .banner-right-content {
      padding-left: 6rem;
    }
    .banner-left-content {
      padding-right: 6rem;
    }
  }
     @media only screen and (max-width: 767px) {
    .banner-right-content img {
      height: 40rem;
    }
   
    .banner-left-content h2 {
      -webkit-line-clamp: 2;
    }
  }
`;
export default BannerItemStyle;