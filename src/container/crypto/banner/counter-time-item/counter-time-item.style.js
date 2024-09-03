import styled from "styled-components"

const CounterItemTimeStyle = styled.div`
  display: inline-block;
  position: relative;
  width: 100%;
  .counter-number {
    display: flex;
    gap: 0.8rem;
    justify-content: center;
    position: relative;
    font-size: 4rem;
    font-weight: 500;
    padding-bottom: 1.5rem;
    line-height: 1.2;
  }
  .counter-title {
    display: block;
    font-weight: 400;
    color: #898990;
    text-transform: capitalize;
    padding: 0 1rem;
  }
`

export default CounterItemTimeStyle
