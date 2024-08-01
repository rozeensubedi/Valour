import styled from "styled-components"

const DiscountAreaStyle = styled.section`
  .site-section.site-discount-section {
    position: relative;
    background-color: #e6e9e4;
    margin: 13rem 0rem;
  }
  .discount-image {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .discount-image img {
    height: 65rem;
    width: 100%;
    object-fit: cover;
  }
  .section-one {
    text-align: left;
  }
  .section-two-wrapper {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
  .section-two {
    text-align: right;
    margin-top: -80px;
    max-width: 450px;
  }
  .section-two h3 {
    line-height: 1;
    color: #181818;
    font-size: 19.9rem;
    font-weight: 900;
    text-transform: uppercase !important;
  }
  .section-two sup {
    top: -75px;
    left: 5px;
    color: #181818;
    font-size: 4.5rem;
    font-weight: 900;
  }
  .section-two sub {
    left: -2.5rem;
    bottom: 3.5rem;
    color: #181818;
    font-weight: 900;
    font-size: 4.2rem;
  }
  ul li {
    font-size: var(--site-font-size-small);
    font-weight: 700;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
  }
  li > span {
    margin-right: 1rem;
  }
  .spin-animation {
    animation: spin 0.5s infinite;
  }

  @media only screen and (max-width: 767px) {
    .section-two-wrapper {
      justify-content: flex-start;
      margin-top: 5rem;
    }
  }
`
export default DiscountAreaStyle
