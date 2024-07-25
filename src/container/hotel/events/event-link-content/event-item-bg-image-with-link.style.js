import styled from "styled-components"

const EventLinkContentStyle = styled.div`
  .event-link-content {
    position: relative;
  }
  .event-link-image img {
    width: 100%;
    height: 20rem;
    object-fit: cover;
    filter: brightness(0.7);
  }
  .event-link-details {
    display: inline-block;
    position: absolute;
    padding: 2rem;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    text-align: center;
  }
  .event-link-details a,
  .event-link-details {
    color: var(--site-alt-text-color);
  }
`
export default EventLinkContentStyle
