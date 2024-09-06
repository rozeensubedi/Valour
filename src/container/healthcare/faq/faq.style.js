import styled from "styled-components"

const FaqStyleWrapper = styled.section`
  .site-section.site-faq-section {
    background: var(--site-primary-color);
    color: var(--site-alt-text-color);
    padding: 0;
  }
  .section-header .site-title {
    color: var(--site-alt-text-color);
  }
  .accordian-item {
    border-radius: 2rem;
    margin-bottom: 2.4rem;
    transition: 0.4s ease-in-out;
    overflow: hidden;
    background-color: #f5f7fa;
    text-align: left;
    position: relative;
    z-index: 3;
  }
  .accordian-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    font-size: 1.8rem;
    font-weight: 800;
    border: 0;
    border-color: #d8dde1;
    color: #333;
    background-color: transparent;
    border-radius: 0;
    min-height: 5.6rem;
    gap: 1rem;
    margin-bottom: 0;
    text-align: left;
    transition: 0.3s;
    cursor: pointer;
    -webkit-box-align: center;
    padding: 1rem 2rem;
  }
  .accordian-title > div {
    justify-content: space-between;
  }
  .accordian-content {
    border-radius: 0;
    border: none;
    padding: 0px 3rem 3rem 3rem;
    margin-top: -0.7rem;
    color: #788094;
  }
  .faq-content-image img {
    width: 100%;
    height: 80rem;
    object-fit: cover;
  }
  .site-faq-section .column-6:first-child {
    align-self: center;
  }
  .site-faq-section .column-6:last-child {
    align-self: end;
  }
  .site-faq-section .sub-title,
  .site-faq-section .sub-title:before {
    color: var(--site-alt-text-color);
  }
  @media only screen and (max-width: 991px) {
    .faq-content-image img {
      height: 70rem;
      object-fit: contain;
    }
    .site-section.site-faq-section {
      padding-top: 9rem;
    }
  }
  @media only screen and (max-width: 600px) {
    .faq-content-image img {
      height: 100%;
    }
  }
`
export default FaqStyleWrapper
