import styled from "styled-components"
import Pattern from "../../../common/assets/images/agency/pattern/pattern-1.webp"

export const FaqStyle = styled.div`
  .site-section.site-faq-section {
    overflow: hidden;
  }
  .site-faq-section .column-6 {
    align-self: center;
  }

  .site-faq-section .accordian-item {
    position: relative;
    overflow: hidden;
    border: none;
  }
  .accordian-item:after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 0.4rem;
    height: 100%;
    background: var(--site-primary-color);
    z-index: 12;
  }
  .site-faq-section .accordian-title {
    padding: 0;
  }
  .site-faq-section .accordian-title > div {
    position: relative;
    background-color: rgb(35 33 33);
    padding: 1.5rem 3rem;
    color: var(--site-alt-text-color);
    font-size: 1.8rem;
    font-weight: 500;
    margin: 0;
    cursor: pointer;
    border: none;
    overflow: hidden;
    transition: all 300ms ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .site-faq-section .accordian-content {
    position: relative;
    display: flex;
    padding: 3rem 6rem 3rem 3rem;
    font-size: var(--site-font-size-normal);
    line-height: 3rem;
    color: #808287;
    background-color: var(--site-secondary-bg-color);
    margin-bottom: 0;
  }
  .site-faq-section .accordian-title-icon-wrapper {
    height: 4rem;
    width: 4rem;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--site-primary-color);
    color: var(--site-text-color);
  }
  .site-faq-section .accordian-title-icon-expanded {
    transform: rotate(180deg);
  }
  .faq-right-content {
    position: relative;
    margin-right: -32rem;
    margin-left: 3.7rem;
  }
  .faq-section-image img {
    width: 100%;
    max-width: 100%;
    height: auto;
  }
  .faq-right-content span {
    position: absolute;
    top: 50%;
    left: -13rem;
    font-size: var(--site-font-size-normal);
    transform: rotate(-90deg);
    letter-spacing: 0.15em;
    text-align: center;
    color: var(--site-alt-text-color);
    line-height: 2.5rem;
    padding: 1.5rem 5rem;
    background-color: var(--site-bg-color);
    text-transform: uppercase;
    z-index: 4;
  }
  .faq-right-content .faq-section-image:before {
    position: absolute;
    left: -4.5rem;
    top: 2.5rem;
    bottom: 2.5rem;
    width: 5rem;
    height: 92%;
    background-image: url(${Pattern});
    background-repeat: no-repeat;
    background-size: cover;
    content: "";
    z-index: -1;
  }
  .faq-content-detail .accordian-list li:first-child .MuiPaper-root {
    margin-bottom: 2rem;
  }

  @media only screen and (max-width: 1200px) {
    .faq-right-content {
      margin-right: 0;
    }
  }
  @media only screen and (max-width: 767px) {
    .faq-right-content .faq-section-image:before,
    .faq-right-content span {
      display: none;
    }
    .faq-right-content{
      margin-left: 0;
    }
  }
  @media (max-width: 991px) {
    .site-faq-section {
      flex-wrap: wrap;
    }
    .site-faq-section .faq-section-image {
      width: 100%;
    }
  }
`
