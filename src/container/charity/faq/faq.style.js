const { default: styled } = require("styled-components")

const FaqStyle = styled.section`
  .faq-image img {
    border-radius: 2rem;
    width: 100%;
    object-fit: cover;
  }
  .faq-content-image {
    position: relative;
    margin-bottom: 8rem;
  }
  .faq-image.faq-image-one img {
    height: 30rem;
    border: 1rem solid #fff;
    animation: moveupdown 4s linear infinite;
  }
  .faq-image.faq-image-three img {
    height: 22rem;
    border: 1rem solid #fff;
    animation: moveleftright 3s linear 0s infinite;
  }
  .faq-image.faq-image-two img {
    height: 60rem;
    clip-path: polygon(0 0, 100% 23%, 100% 100%, 0% 100%);
  }
  .faq-image.faq-image-one {
    position: absolute;
    right: -6.5rem;
    top: -10rem;
    max-width: 29rem;
    z-index: 1;
  }
  .faq-image.faq-image-three {
    position: absolute;
    left: 0;
    bottom: -8.5rem;
    max-width: 23rem;
    z-index: 1;
  }
  .faq-image.faq-image-two {
    margin-top: 10rem;
    margin-left: 8rem;
    margin-right: 4rem;
  }
  @keyframes moveupdown {
    0% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-15px);
    }
    100% {
      transform: translateY(0px);
    }
  }
  @keyframes moveleftright {
    0% {
      transform: translateX(0px);
    }
    50% {
      transform: translateX(-15px);
    }
    100% {
      transform: translateX(0px);
    }
  }
`

export default FaqStyle
