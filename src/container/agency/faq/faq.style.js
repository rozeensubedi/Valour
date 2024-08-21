import styled from "styled-components"
import Pattern from "../../../common/assets/images/agency/pattern/pattern-1.webp"

export const FaqStyle = styled.div`
  .site-section.site-faq-section{
   overflow: hidden;
  }
  .accordian-list {
    margin: 0;
    padding: 0;
  }
  .site-faq-section .accordian-list {
    position: relative;
  }
  .site-faq-section .accordian-item {
    position: relative;
    background-color: #f7f7f7;
    margin-bottom: 2rem;
    overflow: hidden;
    border: none;
  }
  .site-faq-section .accordian-title {
    background-color: #f7f7f7;
  }
  .site-faq-section .accordian-title > div {
    position: relative;
    background-color: #f7f7f7;
    font-size: var(--site-font-size-small);
    font-weight: 800;
    cursor: pointer;
    border: none;
    overflow: hidden;
    transition: all 300ms ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .site-faq-section .accordian-title:before,
  .site-faq-section .MuiCollapse-root:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 0.4rem;
    height: 100%;
    background: -webkit-gradient(
      linear,
      left top,
      left bottom,
      from(#111),
      to(#ff6809)
    ) !important;
    background: linear-gradient(#111, #ff6809);
  }
  .site-faq-section .accordian-content {
    position: relative;
    display: flex;
    padding: 1rem 5.5rem 3rem 2.2rem;
    font-size: var(--site-font-size-normal);
    line-height: 3rem;
    color: #808287;
    margin-bottom: 0;
  }
  .site-faq-section .accordian-title-icon-wrapper {
    height: 4rem;
    width: 4rem;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--site-bg-color);
    color: #000;
  }
  .site-faq-section .accordian-title-icon-expanded {
    transform: rotate(180deg);
    background-color: var(--site-primary-color) !important;
  }
  .site-faq-section .Mui-expanded .title-content {
    color: var(--site-primary-color);
  }
  .site-faq-section .Mui-expanded svg {
    fill: var(--site-bg-color) !important;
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
    left: -13.5rem;
    font-size: var(--site-font-size-normal);
    transform: rotate(-90deg);
    letter-spacing: 0.15em;
    text-align: center;
    color: var(--site-text-color);
    line-height: 2.5rem;
    padding: 1.5rem 5rem;
    background-color: var(--site-bg-color);
    text-transform: uppercase;
    z-index: 4;
  }

  .faq-right-content .faq-section-image::before {
    position: absolute;
    left: -4.5rem;
    top: 2.5rem;
    bottom: 2.5rem;
    width: 5rem;
    background-image: url(${Pattern});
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
  @media (max-width: 991px) {
    .site-faq-section {
      flex-wrap: wrap;
    }
    .site-faq-section > div,
    .site-faq-section .faq-section-image {
      width: 100%;
    }
  }
`
