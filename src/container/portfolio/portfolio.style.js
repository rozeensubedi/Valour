import { createGlobalStyle } from "styled-components"

const PortfolioStyle = createGlobalStyle`
  :root {
  --site-bg-color: #dddddd;
  --site-secondary-bg-color: #54595F;
  --site-text-color: #7A7A7A;
  --site-alt-text-color: #8750F7;
  --site-heading-weight: 800 !important;
  --site-link-color: #050709;
  --site-primary-color: #8750f7;
  --site-secondary-color: #2a1454;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 4rem;
  --site-font-size-large: 6.5rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Poppins", sans-serif;
  --site-font-family-heading: "Montserrat", sans-serif;
  --site-line-height-normal: 1.6;
}
`

export default PortfolioStyle
