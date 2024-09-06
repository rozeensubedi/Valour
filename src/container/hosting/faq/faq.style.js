import styled from "styled-components"
import faqImgShape from "../../../common/assets/images/hosting/faq/faq-shape.webp"

const FaqStyleWrapper = styled.section`
  background-image: url(${faqImgShape});
  background-position: top left;
  background-repeat: no-repeat;
  background-size: contain;
  margin: 9rem 0;

  .column-row .column-6 {
    align-self: center;
  }

  .accordian-item {
    border: none;
    padding: 0;
    margin-bottom: 2rem;
  }
  .faq-content-wrapper .accordian-item:last-child {
    margin-bottom: 0;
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
    text-align: left;
    background-color: rgb(216 227 255);
  }

  .accordian-content {
    font-size: var(--site-font-size-normal);
    font-weight: 400;
    padding: 2rem 4rem 3rem 3rem;
    background-color: #f1f5ff;
  }

  .MuiAccordionSummary-root .Mui-expanded {
    color: var(--site-primary-color);
    background-color: rgb(216 227 255);
  }

  .site-faq-section .column-6:first-child {
    align-self: end;
  }
  @media only screen and (max-width: 1200px) {
    background-image: none;
    margin: 0;
  }
`

export default FaqStyleWrapper
