import styled from "styled-components"

const DiscountAreaStyle = styled.section`
  .site-section.site-discount-section {
    position: relative;
    margin: 16rem 0rem;
  }
  .site-discount-section: before {
    content: "";
    position: absolute;
    width: 90%;
    height: 75%;
    background: radial-gradient(
      circle,
      rgba(0, 185, 139, 0.9) 12%,
      rgba(220, 179, 20, 0.9) 100%,
      rgba(220, 179, 20, 1) 100%,
      rgba(0, 212, 255, 1) 100%
    );
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    filter: blur(225px);
  }

  .site-discount-section .section-header {
    padding-right: 20rem;
    margin-bottom: 0;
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
  .discount-content-detail {
    display: flex;
    justify-content: flex-end;
    margin-top: -8rem;
    flex-direction: column;
    align-items: flex-end;
  }
  .discount-content-detail .site-title-large {
    line-height: 1.2;
    font-size: 19rem;
    font-weight: 800;
    text-transform: uppercase;
    margin-bottom: 2rem;
  }
  .discount-content-detail sup {
    top: -7.5rem;
    left: 0.5rem;
    font-size: 5rem;
  }
  .discount-content-detail sub {
    left: -2.5rem;
    bottom: 3.5rem;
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
  @keyframes bounce-y {
    0% {
      -webkit-transform: translateY(0);
      transform: translateY(0);
    }
    50% {
      -webkit-transform: translateY(30px);
      transform: translateY(20px);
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
    .site-discount-section .section-header {
      padding-right: 0;
    }
    .site-section.site-discount-section {
      margin: 0;
    }
  }
  @media only screen and (max-width: 767px) {
    .discount-content-detail {
      justify-content: center;
      align-items: center;
      margin-top: 0;
    }
    .section-header {
      text-align: center;
    }
  }
`
export default DiscountAreaStyle
