import styled from "styled-components"
import CtaShape from "../../../common/assets/images/healthcare/cta/subscribe-shape.webp"


const CtaStyle = styled.div`
  .site-section.site-cta-section {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
  .section-header .site-title{
    color: var(--site-alt-text-color);
  }
  .cta-section-content {
    position: relative;
    padding: 15rem 8rem 10rem;
    border-radius: 1rem;
    background-color: #3270ff;
    color: var(--site-alt-text-color);
  }
  .cta-section-content:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${CtaShape});
    background-position: center center;
    background-size: contain;
    background-repeat: no-repeat;
  }
  .site-cta-section from {
    position: relative;
  }
  .site-cta-section .site-title-big {
    font-weight: 600;
    font-size: 4.3rem;
  }
  .site-cta-section input {
    height: 5.5rem;
    color: #1b2336;
    border: 0.1rem solid #fff;
    background-color: #fff;
    font-size: 1.6rem;
    padding: 1rem 2rem;
    width: 100%;
    transition: all ease 0.5s;
    border-radius: 0.5rem;
    outline: none;
  }
  .site-cta-section button {
    position: absolute;
    top: 0.3rem;
    right: 1.8rem;
    height: 4.9rem;
    padding: 1rem 2.5rem;
    background-color: #2279fc;
    font-size: 1.6rem;
    color: #fff;
    line-height: 1.5;
    font-weight: 500;
    overflow: hidden;
    display: inline-grid;
    border-radius: 0.3rem;
    border: 1px solid #2279fc;
    transition: all ease 0.5s;
  }
  .cta-section-content .column-5 {
    align-self: center;
  }
  .cta-section-content p {
    font-size: 1.6rem;
  }
  .site-cta-section input[type="email"]:focus {
    border-color: transparent;
  }
  @media only screen and (max-width: 991px) {
    .cta-section-content {
      padding: 6rem 7rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .cta-section-content {
      padding: 3rem;
    }
  }
`
export default CtaStyle