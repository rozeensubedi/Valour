import styled from "styled-components"

const AboutMeStyle = styled.section`
  .about-content-image {
    background: #d4cce4;
    border-top-right-radius: 12rem;
    border-bottom-left-radius: 12rem;
    overflow: hidden;
    position: relative;
    padding: 1.5rem;
  }
  .about-content-image img {
    background: var(--site-primary-color);
    width: 100%;
    height: 62rem;
    object-fit: cover;
    border-top-right-radius: 11rem;
    border-bottom-left-radius: 11rem;
  }
  .experince-year-detail {
    position: absolute;
    top: 4rem;
    left: 4rem;
  }
  .experince-year-number {
    font-size: var(--site-font-size-medium);
    font-weight: 700;
    background: #eaeaea;
    height: 8rem;
    width: 8rem;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
  }
  .experince-year-title {
    color: var(--site-alt-text-color);
    font-weight: 400;
    font-size: 1.5rem;
    padding-top: 1rem;
    display: block;
  }
  .about-feature-list {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  .about-feature-list li{
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
  }
  .about-feature-list .about-number {
    display: inline-block;
    font-size: var(--site-font-size-medium);
    font-weight: 700;
    color: var(--site-primary-color);
    position: relative;
  }
  .about-feature-list .about-title {
    display: inline-block;
    font-weight: 500;
  }
  .site-about-section .column-6 {
    align-self: center;
  }
  .site-about-section .button {
    display: inline-flex;
    gap: 1rem;
    align-items: center;
  }
  .site-about-section .button:hover {
    background: transparent;
    color: var(--site-text-color);
  }
  @media only screen and (min-width: 1201px) {
    .site-about-section .column-6:first-child {
      padding-right: 4rem;
    }
    .site-about-section .column-6:last-child {
      padding-left: 4rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .about-content-image img {
      height: 100%;
    }
  }
`
export default AboutMeStyle
