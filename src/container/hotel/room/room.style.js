import styled from "styled-components"

const RoomStyle = styled.section`
  .room-site-header {
    text-align: center;
  }
  .room-card-image {
    width: 100%;
    height: 350px;
    display: block;
    box-sizing: border-box;
    object-fit: cover;
  }
  .room-card-content {
    width: 100%;
    margin-right: 0px !important;
    margin-left: 0px !important;
  }
  .room-card-content h3 {
    line-height: 1.2em;
    text-transform: uppercase;
    margin: 0;
    color: var(--swiper-theme-color);
  }
  .room-card-content a {
    color: var(--swiper-theme-color);
  }
  .room-card-content span {
    font-size: var(--site-font-size-normal);
  }
  .card-price {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
  .price {
    font-size: var(--site-font-size-medium) !important;
    font-weight: bolder;
    color: var(--swiper-theme-color);
  }
  .site-room-section .column-row:first-child .column-12{
    padding: 0 12rem;
  }
`
export default RoomStyle
