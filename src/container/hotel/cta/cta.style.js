import styled from "styled-components"
import InputPlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp"

const CtaStyle = styled.section`
  .site-section.site-cta-section {
    position: relative;
    background-image: url(${InputPlaceholderLandscape});
    background-position: right center;
    background-repeat: no-repeat;
    background-size: cover;
    padding: 10rem 0;
    color: var(--site-alt-text-color);
  }
    .site-cta-section .site-title{
        color: var(--site-alt-text-color);

    }
  .site-section.site-cta-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: linear-gradient(-90deg, #0000000f 0%, #1d1d1d9e 100%);
  }
  .payment-option-info ul {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }
  .payment-option-info svg {
    width: 4rem;
    height: 4rem;
  }
  .discount-option-info {
    display: inline-block;
    text-align: center;
    padding: 4rem 4.5rem;
    background-color: var(--site-primary-color);
    border-radius: 50%;
    margin-left: 3rem;
    animation: zoom-effect 5s ease-in-out infinite;
  }
  .site-cta-section .column-6 {
    align-self: center;
  }
  .cta-section-image {
    margin-top: -15rem;
    margin-left: 15rem;
  }
  .cta-section-image img {
    width: 45rem;
    height: 35rem;
    object-fit: contain;
  }
  @keyframes zoom-effect {
    0% {
      transform: scale(0.9, 0.9);
    }
    50% {
      transform: scale(1.1, 1.1);
    }
    100% {
      transform: scale(0.9, 0.9);
    }
  }
`
export default CtaStyle
