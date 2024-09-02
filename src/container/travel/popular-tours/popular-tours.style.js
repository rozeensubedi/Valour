import styled from "styled-components"

const PopularToursStyle = styled.section`
  .subtitle-link {
    align-items: center;
    color: var(--site-secondary-color);
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 1.5rem;
  }
  .popular-tour-swiper .swiper{
    padding: 0 0.5rem 1rem;
  } 
  
  .popular-tour-swiper .swiper-button-prev,
  .popular-tour-swiper .swiper-button-next {
    width: 4rem;
    height: 4rem;
    background: var(--site-secondary-bg-color);
    border-radius: 50%;
    border: 0.3rem solid var(--site-primary-color);
  }
  .popular-tour-swiper .swiper-button-prev:after,
  .popular-tour-swiper .swiper-button-next:after {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--site-primary-color);
  }
    @media (max-width: 1200px) {
    
     
    }
`
export default PopularToursStyle
