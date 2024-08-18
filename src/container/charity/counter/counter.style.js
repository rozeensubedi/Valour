import styled from "styled-components"

const CounterStyle = styled.section`
  .site-section.site-counter-section {
    margin: 7rem 0;
    background-color: var(--site-tertiary-bg-color);
    padding: 10rem 0 !important;
  }
  .counter-items-list {
    display: flex;
    gap: 1rem;
    flex-direction: column;
    align-items: center;
  }
  .counter-items-list p {
    margin: 0;
    color: #686868;
    font-weight: 400;
  }
  .counter-items-list h3 {
    margin: 0;
  }
`

export default CounterStyle
