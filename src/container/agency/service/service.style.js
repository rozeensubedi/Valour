import styled from "styled-components"

export const ServiceStyle = styled.div`
  .service-section-detail {
    padding:4rem;
    background-color: #fff;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
    min-height: 35rem;
    align-content: center;
  }
  .service-section-detail:hover {
    background: -webkit-gradient(
      linear,
      left top,
      right top,
      from(#ff6809),
      color-stop(50%, #ffc709),
      to(#ffe709)
    );
    background: -webkit-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: -o-linear-gradient(left, #ff6809, #ffc709, #ffe709);
    background: linear-gradient(to right, #ff6809, #ffc709, #ffe709);
  }
  .service-section-detail:before {
    width: calc(50% + 10px);
    height: calc(50% + 10px);
    margin: 0px;
  }
  .site-service-section .column-4:first-child .service-section-detail:before {
    top: -17px;
    right: initial;
    bottom: initial;
    left: -5px;
  }
  .site-service-section .column-4:last-child .service-section-detail:before {
    bottom: -17px;
    left: initial;
    top: initial;
    right: -5px;
  }
  .site-service-section .column-4:first-child .service-section-detail:before,
  .site-service-section .column-4:last-child .service-section-detail:before {
    position: absolute;
    z-index: -1;
    content: "";
    width: calc(50% + 10px);
    height: calc(50% + 10px);
    border: none;
    background-image: -webkit-linear-gradient(
      to right,
      #ff6809,
      #ffc709,
      #ffe709
    );
    background-image: linear-gradient(to right, #ff6809, #ffc709, #ffe709);
    transition-timing-function: cubic-bezier(0.25, 0.25, 0.75, 0.75);
    transition-duration: 0.4s;
    transition-property: opacity, transform;
  }
  .site-service-section .column-4:hover .service-section-detail:hover:before {
    width: calc(90% + 10px);
    height: calc(90% + 10px);
    opacity: 0.4;
  }
  .icons-button svg {
    width: 3rem;
    height: 3rem;
  }
`
