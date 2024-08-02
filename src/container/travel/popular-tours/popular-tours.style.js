import styled from "styled-components"

const PopularToursStyle = styled.section`
  header a {
    color: var(--site-primary-color);
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    margin-top: 1.5rem;
  }
  .popular-tour-swiper .swiper-button-prev,
  .popular-tour-swiper .swiper-button-next {
    width: 4rem;
    height: 4rem;
    background: var(--site-bg-color);
    border-radius: 50%;
    border: 0.3rem solid var(--site-secondary-color);
  }
  .popular-tour-swiper .swiper-button-prev:after,
  .popular-tour-swiper .swiper-button-next:after {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--site-secondary-color);
  }
`
export default PopularToursStyle
