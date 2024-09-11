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
    border: 1rem solid var(--site-bg-color);
    animation: moveupdown 4s linear infinite;
  }
  .faq-image.faq-image-three img {
    height: 22rem;
    border: 1rem solid var(--site-bg-color);
    animation: moveleftright 3s linear 0s infinite;
  }
  .faq-image.faq-image-two img {
    height: 60rem;
    clip-path: polygon(0 0, 100% 23%, 100% 100%, 0% 100%);
  }
  .faq-image.faq-image-one {
    position: absolute;
    right: -1.5rem;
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
  .faq-shape-image {
    display: block;
    width: 15rem;
    height: 15rem;
    border: 1rem solid var(--site-primary-color);
    border-radius: 50%;
    position: absolute;
    top: 0px;
    right: 20rem;
    z-index: -1;
    animation: rotated 10s infinite linear;
  }
  .faq-shape-image:before {
    content: "";
    display: block;
    width: 9rem;
    height: 9rem;
    border: 1rem dashed var(--site-secondary-color);
    border-radius: 50%;
    position: absolute;
    top: 2rem;
    right: 2rem;
    z-index: -1;
  }
  .faq-accordian-content {
    display: flex;
    align-items: center;
  }
  .faq-accordian-content span {
    display: block;
    width: 4rem;
    font-weight: 700;
    font-size: 1.8rem;
    color: var(--site-primary-color);
    font-family: var(--site-font-family-heading);
  }
  .faq-accordian-content h3 {
    margin-bottom: 0;
    font-weight: 600;
  }
  .faq-accordian-wrapper .MuiPaper-root {
    background-color: var(--site-tertiary-bg-color);
    border-radius: 1.5rem;
    margin-bottom: 2rem;
    border: none;
    padding: 1.5rem;
    overflow: hidden;
  }
  .faq-accordian-wrapper .MuiPaper-root:last-child {
    margin-bottom: 0rem;
  }
  .faq-accordian-wrapper .MuiButtonBase-root.MuiAccordionSummary-root {
    background-color: transparent;
  }
  .faq-accordian-wrapper .MuiAccordionSummary-content {
    justify-content: space-between;
    align-items: center;
    margin: 0;
  }
  .faq-accordian-wrapper .MuiAccordionSummary-content svg {
    width: 3rem;
    height: 3rem;
    color: var(--site-primary-color);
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
  @keyframes rotated {
    0% {
      transform: rotate(0);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  @media only screen and (max-width: 767px) {
    .faq-image.faq-image-one,
    .faq-image.faq-image-three,
    .faq-shape-image {
      display: none;
    }
  }
  @media only screen and (min-width: 768px) {
    .faq-image.faq-image-two {
      margin-top: 10rem;
      margin-left: 8rem;
      margin-right: 4rem;
    }
  }
`

export default FaqStyle
