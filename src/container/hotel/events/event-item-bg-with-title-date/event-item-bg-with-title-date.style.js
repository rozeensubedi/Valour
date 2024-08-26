import styled from "styled-components"

const EventDateContentStyle = styled.div`
  .event-date-content {
    position: relative;
  }
  .event-date-image img {
    width: 100%;
    height: 44.5rem;
    object-fit: cover;
    filter: brightness(0.7);
  }
  .event-date-details {
    display: inline-block;
    position: absolute;
    bottom: 0;
    left: 0;
    padding: 3rem;
    width: 100%;
  }
  .event-item-date {
    display: inline-block;
    font-size: 1.1rem;
    letter-spacing: 0.4rem;
    line-height: 1em;
    border-left: 0.2rem solid var(--site-bg-color);
    text-transform: uppercase;
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }
  .event-date-details a,
  .event-date-details , .event-date-details .site-title {
    color: var(--site-alt-text-color);
  }
`
export default EventDateContentStyle
