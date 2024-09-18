import styled from "styled-components"
import PlaceholderLandscape from "../../../common/assets/images/placeholder-landscape.webp"

export const TestimonialWrapper = styled.div`
  .site-testimonial-section {
    padding-top: 0;
  }
  .block-section-image {
    position: relative;
    width: 100%;
    height: 60rem;
    background-image: url(${PlaceholderLandscape});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }
  .block-section-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(18, 19, 25, 0.45);
    z-index: 1;
  }

  @media only screen and (max-width: 991px) {
    .site-testimonial-section .column.column-5 {
      display: none;
    }
    .block-section-image {
      height: 100%;
      padding-top: 10rem;
      padding-bottom: 10rem;
    }

    .site-testimonial-section {
      margin-bottom: 0;
    }
  }
`
