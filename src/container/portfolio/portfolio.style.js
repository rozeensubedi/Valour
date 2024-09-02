import { createGlobalStyle } from "styled-components"

const PortfolioStyle = createGlobalStyle`
  :root {
  --site-bg-color: #ffffff;
  --site-secondary-bg-color: #000;
  --site-text-color: #140c1c;
  --site-alt-text-color: #fff;
  --site-heading-weight: 800 !important;
  --site-link-color: #050709;
  --site-primary-color: #8750f7;
  --site-secondary-color: #2a1454;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3.5rem;
  --site-font-size-big: 5rem;
  --site-font-size-large: 6.5rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Poppins", sans-serif;
  --site-font-family-heading: "Montserrat", sans-serif;
  --site-line-height-normal: 1.6;
}
.bg-overlay{
  position: relative;
}
.bg-overlay:before{
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 22rem;
    height: 22rem;
    border-radius: 50%;
    background: linear-gradient(260deg, var(--site-primary-color) 100%, rgba(115, 67, 210, 0) 0%);
    filter: blur(150px);
    margin-left: -5%;
    margin-bottom: -5%;
    z-index: -1;
}
`

export default PortfolioStyle
