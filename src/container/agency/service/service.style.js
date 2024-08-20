import styled from "styled-components"

export const ServiceStyle = styled.div`
  .site-service-section .column-4:first-child .service-section-detail:before {
    top: -1.7rem;
    right: initial;
    bottom: initial;
    left: -0.5rem;
  }
  .site-service-section .column-4:last-child .service-section-detail:before {
    bottom: -1.7rem;
    left: initial;
    top: initial;
    right: -0.5rem;
  }
  .site-service-section .column-4:first-child .service-section-detail:before,
  .site-service-section .column-4:last-child .service-section-detail:before {
    position: absolute;
    z-index: -1;
    content: "";
    width: calc(50% + 1rem);
    height: calc(50% + 1rem);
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
    width: calc(90% + 1rem);
    height: calc(90% + 1rem);
    opacity: 0.4;
  }
`
