import styled from "styled-components"

const EventStyle = styled.section`
  .event-content {
    padding: 2.5rem 3rem;
  }
  .event-item {
    background: linear-gradient(
      335deg,
      #435fb2 0%,
      #111b5e 66.48%,
      #0c1449 100%
    );
    border-radius: 2rem;
    border: 1px solid #6780d2;
    color: #fff;
  }
  .event-item img {
    border-radius: 2rem 2rem 0 0;
  }
  .event-location {
    font-weight: 500;
    color: #c1c7de;
  }
  .event-location span {
    padding-left: 1.2rem;
  }
  .event-title {
    font-size: var(--site-font-size-small);
    line-height: 3.4rem;
    letter-spacing: -0.03px;
    padding: 1.5rem 0;
    font-weight: 700;
  }
  .event-title a {
    color: #fff;
  }
`

export default EventStyle
