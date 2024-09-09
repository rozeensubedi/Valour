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
    line-height: 1;
  }
  .number-area .time {
    font-size: 2.4rem;
    font-weight: 500;
    color: #888e9e;
  }
`

export default TimerComponentStyle
