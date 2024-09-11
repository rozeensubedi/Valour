import styled from "styled-components"

const FaqStyle = styled.div`
  .faq-accordian-item .accordian-title-content {
    display: flex;
    gap: 1rem;
    align-items: baseline;
  }
  .accordian-title-content h3 {
    margin-bottom: 0;
    font-weight: 500;
  }
  .faq-accordian-item .accordian-question {
    text-transform: uppercase;
    font-weight: 800;
    min-width: 2rem;
  }
  .faq-accordian-item .accordian-content {
    color: #888e9e;
    font-size: 1.8rem;
    background-color: rgba(242, 242, 254, 0.09);
  }
  .faq-accordian-item .MuiAccordionDetails-root {
    padding: 2.5rem 3rem 3rem;
    min-height: 14rem;
  }
  .faq-accordian-item .MuiPaper-root {
    border-radius: 1.5rem;
    overflow: hidden;
  }
  .faq-accordian-item .accordian-item {
    background-color: transparent;
  }
  .accordian-title {
    background-color: rgba(242, 242, 254, 0.2);
    padding: 0 3rem;
    color: var(--site-text-color);
    font-size: var(--site-font-size-small);
  }
  .accordian-title > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 2rem 0;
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
