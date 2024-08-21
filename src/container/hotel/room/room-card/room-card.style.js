import styled from "styled-components"

const RoomCardStyle = styled.div`
  .room-card-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
  }
  .room-card-image {
    position: relative;
  }
  .room-card-image .card-price {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    position: absolute;
    bottom: 5rem;
    right: -0.1rem;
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
  .room-card-items:not(:last-child) .room-items-title {
    display: block;
    text-transform: uppercase;
    padding-right: 2rem;
    border-right: 0.1rem solid;
  }
  .room-items-image {
    width: 2rem;
    height: 2rem;
  }
  .room-card-info {
    opacity: 0;
    transform: translateY(30px);
    transition: 0.37s ease-in-out;
    transition: opacity 0.37s ease-out,
    transform 0.55s cubic-bezier(0.18, 0.79, 0.29, 0.93);
  }
  @media only screen and (max-width: 767px) {
    .room-card-items,
    .room-items-title {
      padding-right: 1rem;
    }
    .room-card-image img {
      height: 30rem;
  }
  @media only screen and (max-width: 467px) {
    .room-info-details {
      flex-direction: column;
      align-items: flex-start;
    }
    .room-card-items:not(:last-child) .room-items-title{
      border-right: none;
    }
    .room-section-swiper {
    padding: 0 1.5rem;
}
  }
`

export default RoomCardStyle
