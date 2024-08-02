import styled from "styled-components"

const DiscountAreaStyle = styled.section`
  .site-section.site-discount-section {
    position: relative;
    background-color: #e6e9e4;
    margin: 11rem 0rem;
  }
  .discount-image {
    position: absolute;
    top: 50%;
    left: 48%;
    transform: translate(-50%, -50%);
  }
  .discount-image img {
    height: 65rem;
    width: 100%;
    object-fit: cover;
    animation: bounce-y 5s infinite linear;
  }
  .discount-right-content {
    display: flex;
    justify-content: flex-end;
    margin-top: -8rem;
    width: 100%;
  }
  .discount-percentage .site-title-large {
    line-height: 1.2;
    color: #181818;
    font-size: 19rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  .discount-percentage sup {
    top: -7.5rem;
    left: 0.5rem;
    color: #181818;
    font-size: 5rem;
    font-weight: 800;
  }
  .discount-percentage sub {
    left: -2.5rem;
    bottom: 3.5rem;
    color: #181818;
    font-weight: 800;
    font-size: 4rem;
  }
  .discount-items li {
    font-size: var(--site-font-size-small);
    font-weight: 700;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1.5rem;
  }
  .spin-animation {
    animation: spin 0.5s infinite;
  }
  @keyframes bounce-y {
    0% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
    50% {
      -webkit-transform: translateY(30px);
      transform: translateY(30px);
    }
    100% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
  }
  @media only screen and (max-width: 991px) {
    .discount-image {
      display: none;
    }
    .site-section.site-discount-section {
      margin: 0;
    }
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .discount-left-content {
      padding-right: 8rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .discount-right-content {
      justify-content: center;
      margin-top: 0;
    }
    .discount-left-content {
      text-align: center;
    }
  }
`
export default DiscountAreaStyle
