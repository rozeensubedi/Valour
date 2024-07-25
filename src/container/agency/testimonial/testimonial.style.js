import styled from "styled-components"
import bgImage from "../../../common/assets/images/agency/testimonial/testimonial-bg-image.webp"

export const TestimonialWrapper = styled.div`
  .site-testimonial-section {
     padding-top: 0;
     padding-bottom: 9rem;
  }
  .block-section-image {
    position: relative;
    width: 100%;
    height: 60rem;
    background-image: url(${bgImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    color: var(--site-alt-text-color);
  }
  .block-section-image:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgb(18 19 25 / 48%);
    z-index: 1;
  }
  
  @media only screen and (max-width: 991px) {
    .site-testimonial-section .column.column-5 {
      display: none;
    }
    .block-section-image{
      height: 100%;
      padding-top: 10rem;
      padding-bottom: 10rem;
    }
   
    .site-testimonial-section{
     margin-bottom: 0;
    }
  } 
 
`
