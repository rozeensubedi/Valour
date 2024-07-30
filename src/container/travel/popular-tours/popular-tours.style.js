import styled from "styled-components"

const PopularToursStyle = styled.section`
  text-align: center;
  img {
    min-width: 100%;
    object-fit: cover;
  }
    .site-title{
      font-weight: 800 !important;
    }

  .popular-tours-wrapper {
    padding-top: 6rem;
    padding-bottom: 3rem;
  }
  .popular-tours-wrapper > a {
    color: #e66836;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }
`
export default PopularToursStyle
