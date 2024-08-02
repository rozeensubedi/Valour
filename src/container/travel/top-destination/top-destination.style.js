import styled from "styled-components"

const DestinationStyle = styled.div`
  .site-section.site-top-destination{
    padding: 0;
  }
  .top-destination-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
    transition: all 500ms ease;
  }
  .top-destination-content:hover .top-destination-image img{
    webkit-transform: scale(1.1);
    transform: scale(1.1);
  }
  .destination-title-price {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
    border-bottom: 0.1rem solid #eae8e8;
  }
  .destination-trip-time {
    font-size: 2rem;
    font-weight: 600;
    padding: 0.5rem 0;
  }
  .top-destination-content {
    position: relative;
    overflow: hidden;
    border-radius: 2rem;
  }
  .top-destination-details {
    position: absolute;
    bottom: 0;
    left: 0;
    color: var(--site-alt-text-color);
    width: 100%;
    padding: 3rem;
    z-index: 1;
  }
  .top-destination-details:before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: -moz-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -ms-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -o-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -webkit-linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    background-image: -webkit-gradient(
      linear,
      center top,
      center bottom,
      from(transparent),
      to(rgba(0, 0, 0, 0.9))
    );
    background-image: linear-gradient(
      to bottom,
      transparent 0,
      rgba(0, 0, 0, 0.4) 70%,
      rgba(0, 0, 0, 0.9) 100%
    );
    z-index: -1;
`

export default DestinationStyle
