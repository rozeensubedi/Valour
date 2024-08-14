import styled from "styled-components"

const TimerComponentStyle = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  .number-area .number {
    display: inline-block;
    color: var(--site-primary-color);
    font-size: var(--site-font-size-big);
    font-weight: 700;
  }
  .number-area .time {
    font-size: 2.4rem;
    font-weight: 500;
    color: #888e9e;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .number-area .number {
      font-size: 3.2rem;
    }
    @media only screen and (max-width: 700px) {
      .number-area .number {
        font-size: 2.5rem;
      }
    }
  }
`

export default TimerComponentStyle
