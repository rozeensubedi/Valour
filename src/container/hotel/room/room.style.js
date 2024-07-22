import styled from "styled-components"

const RoomStyle = styled.section`
  .room-card-image {
    position: relative;
  }
  .room-card-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
  }
  .room-card-image .card-price {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    position: absolute;
    bottom: 5rem;
    right: 0;
    background-color: var(--site-bg-color);
    padding: 0.5rem 2rem;
    transition: clip-path 0.55s cubic-bezier(0.51, 0.01, 0, 1.06);
    clip-path: inset(0 0 0 100%);
  }
  .card-price span:first-child {
    text-transform: uppercase;
    font-weight: 400;
  }
  .room-info-details {
    display: flex;
    align-items: center;
  }
  .room-card-items {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    padding-right: 2rem;
  }
  .room-items-title {
    display: block;
    text-transform: uppercase;
    padding-right: 2rem;
    border-right: 0.1rem solid;
  }
  .room-items-image {
    width: 2rem;
    height: 2rem;
  }
  .swiper-slide-active .card-price,
  .room-card-content:hover .card-price {
    clip-path: inset(0 0 0 0);
  }

  .room-card-info {
    opacity: 0;
    transform: translateY(30px);
    transition: 0.37s ease-in-out;
    transition: opacity 0.37s ease-out,
      transform 0.55s cubic-bezier(0.18, 0.79, 0.29, 0.93);
  }
  .swiper-slide-active .room-card-info,
  .room-card-content:hover .room-card-info {
    opacity: 1;
    transform: translateY(0);
  }
  .rooms-area {
    padding: 0 4rem;
  }
  @media only screen and (min-width: 1400px) {
    .rooms-area {
      padding-left: calc((100% - 130rem) / 2);
      padding-right: 0;
    }
  }
`
export default RoomStyle
