import styled from "styled-components"

const FaqStyle = styled.div`
  .faq-accordian-item .accordian-title-content {
    display: flex;
    gap: 1rem;
    align-items: baseline;
  }
  .accordian-title-content h3 {
    margin-bottom: 0;
    font-weight: 600;
  }
  .faq-accordian-item .accordian-question {
    text-transform: uppercase;
    font-weight: 800;
  }
  .faq-accordian-item .accordian-content {
    color: var(--site-text-color);
    font-size: 1.8rem;
    border: 1px solid #fff;
    border-radius: 1rem;
    border-top: none;
    border-top-right-radius: 0;
    border-top-left-radius: 0;
    margin-top: -1rem;
  }
  .faq-accordian-item .MuiAccordionDetails-root {
    padding: 2.5rem 3rem 3rem;
  }
  .faq-accordian-item .accordian-item {
    background-color: transparent;
  }
  .accordian-title {
    background-color: transparent;
    padding: 0 3rem;
    color: #fff;
    border-radius: 1rem;
    font-size: var(--site-font-size-small);
    border: 0.1rem solid var(--site-text-color);
  }
  .accordian-title > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-left: 0;
  }
  .accordian-title svg {
    animation: rotate180 0.5s forwards;
    transition: animation all 0.5s;
  }
  @keyframes rotate180 {
    from {
      rotate: y 0deg;
    }
    to {
      rotate: y 180deg;
    }
  }
`

export default FaqStyle
