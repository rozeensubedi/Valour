import styled from "styled-components"
import CategoriesImgThree from "../../../common/assets/images/healthcare/categories/categories-img-three.webp"

const CategoriesStyle = styled.section`
  

  
  .site-categories-section .column-4:nth-child(2) .categories-detail,
  .site-categories-section .column-4:nth-child(2) .categories-image {
    background-color: var(--site-secondary-color);
  }
  .site-categories-section .column-4:nth-child(3) .categories-detail {
    background-image: url(${CategoriesImgThree});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
    z-index: 1;
  }
  .site-categories-section .column-4:nth-child(3) .categories-detail:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: -1;
  }
  .categories-info-contact {
    display: flex;
    gap: 3rem;
    align-items: center;
  }
  .contact-info svg {
    width: 5rem;
    height: 5rem;
  }
  .contact-number span {
    display: block;
  }
  .contact-number .number {
    font-size: 2.5rem;
    font-weight: 800;
  }
  @media only screen and (max-width: 767px) {
    .categories-detail {
      border-radius: 3rem;
      padding:3rem;
      clip-path: none;
      overflow: hidden;
    }
    .categories-section-content .categories-image{
      top: 1.3rem;
      right: 1.3rem;
    }
`

export default CategoriesStyle
