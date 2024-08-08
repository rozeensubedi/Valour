import styled from "styled-components"
import BannerImg from "../../../common/assets/images/crypto/banner/banner-bg.webp"

const BannerStyle = styled.section`
  .site-section.site-banner-section {
    background-image: url(${BannerImg});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center center;
    position: relative;
    min-height: 90rem;
    padding: 26rem 0 10rem !important;
    margin-bottom: 7rem;
  }
  .site-section.site-banner-section:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
    background-image: linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.7) 35%,
      rgba(0, 0, 0, 0.9) 50%
    );
    opacity: 0.7;
  }
  .site-banner-section h1,
  .site-banner-section h3 {
    font-weight: 500;
    word-spacing: 0.3rem;
  }
  .site-banner-section h1 span {
    font-weight: 800;
    color: var(--site-secondary-color);
  }
  .counter-time {
    display: flex;
    align-items: center;
    border: 0.1rem solid var(--site-text-color);
    padding: 2rem 1rem 3rem;
    border-radius: 1rem;
    margin-right: 7rem;
  }
  .counter-time-item {
    display: inline-block;
    position: relative;
    width: 25%;
  }
  .counter-number {
    display: block;
    position: relative;
    font-size: 4rem;
    font-weight: 500;
    padding: 1rem;
    line-height: 1.2;
  }
  .counter-title {
    display: block;
    font-size: 1.2rem;
    font-weight: 500;
    text-transform: uppercase;
    padding: 0 1rem;
  }
  .counter-time-item:not(:last-child) .counter-number:after {
    content: ":";
    font-size: 2rem;
    font-weight: 600;
    left: 100%;
    position: absolute;
    top: 2.5rem;
    -moz-transform: translateX(-50%);
    -webkit-transform: translateX(-50%);
    transform: translateX(-50%);
  }
  .banner-payment .banner-title {
    font-size: var(--site-font-size-small);
    font-weight: 500;
    display: block;
    margin-top: 3rem;
  }
  .banner-payment ul {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin: 0;
  }
  .banner-payment li {
    display: flex;
    align-items: start;
    gap: 1rem;
    margin-top: 1rem;
  }
  .site-button:last-child:hover {
    border-color: var(--site-secondary-color);
  }
  .site-banner-section .column {
    align-self: center;
  }
  .site-button:last-child {
    baclground-image: transparent;
    background-image: none;
    border: 0.2rem solid var(--site-primary-color);
  }
  @media only screen and (min-width: 991px) {
    .banner-image-content {
      text-align: end;
      margin-left: 6rem;
    }
  }
  @media only screen and (max-width: 991px) {
    .site-banner-section .column-5 {
      text-align: center;
    }
    .banner-payment ul {
      justify-content: center;
      flex-wrap: wrap;
      row-gap: 0.5rem;
    }
    .counter-time {
      margin-right: 0;
    }
  }
  @media only screen and (min-width: 701px) and (max-width: 991px) {
    .site-banner-section .column-5 {
      padding: 0 4rem;
    }
  }
`

export default BannerStyle
