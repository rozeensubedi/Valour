import styled from "styled-components"
import faqImgShape from "../../../common/assets/images/hosting/faq/faq-shape.webp"

const FaqStyleWrapper = styled.section`
  .site-section.site-faq-section {
    background-image: url(${faqImgShape});
    background-position: top left;
    background-repeat: no-repeat;
    background-size: auto;
    padding: 2rem 0 9rem;
  }
  .accordian-item {
    border: none;
    padding: 0;
    margin-bottom: 10px;
  }
  .accordian-title {
    padding: 0;
    min-height: 100%;
    background: none;
    cursor: pointer;
  }
  .accordian-title .MuiAccordionSummary-content {
    display: flex;
    justify-content: space-between;
    margin: 0;
    position: relative;
    padding: 1.5rem 4rem 1.5rem 3rem;
    font-weight: 700;
    font-size: var(--site-font-size-small);
    text-align: left;
    border: none;
    background-color: #f1f5ff;
  }
  .accordian-content {
    font-size: var(--site-font-size-normal);
    font-weight: 400;
    padding: 2rem 4rem 3rem 3rem;
    border: 0.1rem solid #dfdfdf;
    border-top: none;
  }
  .MuiAccordionSummary-root .Mui-expanded {
    color: var(--site-primary-color);
    background-color: #f1f5ff;
    border: 0.1rem solid #dfdfdf;
  }
  .site-faq-section .column-6:first-child {
    align-self: end;
  }
  
  @media only screen and (max-width: 1200px) {
    .site-section.site-faq-section {
      background-image: none;
    }
  }
`

export default FaqStyleWrapper
