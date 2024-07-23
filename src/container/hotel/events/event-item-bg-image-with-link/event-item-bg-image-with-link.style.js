import styled from "styled-components"

const EventItemBgImageWithLinkStyle = styled.div`
  .event-link-blog {
    position: relative;
  }
  .event-link-image img {
    width: 100%;
    height: 20rem;
    object-fit: cover;
    filter: brightness(0.5);
  }
  .event-link-content {
    display: inline-block;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    text-align: center;
  }
  .event-link-content a,
  .event-link-content {
    color: var(--site-alt-text-color);
  }
`
export default EventItemBgImageWithLinkStyle
