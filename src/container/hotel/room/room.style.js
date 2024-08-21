import styled from "styled-components"

const RoomStyle = styled.section`
  .room-section-swiper {
    padding: 0 4rem;
  }
  .swiper-slide-active .room-card-info,
  .room-card-content:hover .room-card-info {
    opacity: 1;
    transform: translateY(0);
  }
  .swiper-slide-active .card-price,
  .room-card-content:hover .card-price {
    clip-path: inset(0 0 0 0);
  }
  @media only screen and (min-width: 1400px) {
    .room-section-swiper {
      padding-left: calc((100% - 130rem) / 2);
    }
  }
  @media only screen and (min-width: 991px) {
    .room-section-swiper {
      padding-right: 0;
      overflow: hidden;
    }
  }
`
export default RoomStyle
