import styled from "styled-components"

const CounterStyle = styled.section`
  .site-section.site-counter-section {
    padding-top: 0;
  }
  .counter-section-content {
    display: flex;
    gap: 2rem;
    align-items: center;
    color: var(--site-primary-color);
  }
  .counter-section-content .counter-number {
    font-size: var(--site-font-size-large);
    font-weight: 700;
  }
  .counter-section-content .counter-title {
    font-size: 1.8rem;
  }
  @media only screen and (max-width: 1200px) {
    .site-counter-section .column-row,
    .counter-section-content {
      justify-content: center;
    }
  }
`

export default CounterStyle
