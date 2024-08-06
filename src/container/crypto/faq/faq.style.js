import styled from "styled-components"

const FaqStyle = styled.div`
  .accordian-item {
    background-color: var(--site-seconadary-bg-color);
    border-radius: 3.3rem;
    padding: 0.1rem 2rem;
    border: 2px solid var(--site-alt-text-color);
  }
  .accordian-title, .accordian-content {
    background-color: var(--site-seconadary-bg-color);
    padding: 0 !important;
    color: #fff;
        font-size: var(--site-font-size-small);

  }
        .column{
        align-self: flex-start;
        }
    .accordian-content{
    padding: 0.5rem 5rem 2rem!important;
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-normal);
    }
  .accordian-title > div,
  .accordian-title-wrapper,
  .number-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .accordian-title-wrapper {
    gap: 1.5rem;
  }
  .number-wrapper {
    height: 2.6rem;
    width: 2.6rem;
    line-height: 2.6rem;
    padding: 1rem;
    background: linear-gradient(
      38deg,
      var(--site-primary-color),
      rgba(46, 32, 255, 0.27),
      var(--site-secondary-color)
    );
    border-radius: 50%;
    justify-content: center !important;
    font-size: var(--site-font-size-normal);
    font-weight: 600;
    color: var(--site-secondary-color);
    text-align: center;
    position: relative;
    z-index: 1;
  }
    .accordian-title svg{
  animation: rotate180 0.5s forwards;
  transition: animation all 0.5s;
    }
  .faq-heading-section{
  text-align: center;
  }
    @keyframes rotate180 {
  from {
    rotate: y 0deg
  }
  to {
    rotate: y 180deg
  }
}
`

export default FaqStyle
