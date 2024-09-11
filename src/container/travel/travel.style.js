import { createGlobalStyle } from "styled-components"

const TravelStyle = createGlobalStyle`
  :root {
  --site-bg-color: #f8f4f1;
  --site-secondary-bg-color: #fff;
  --site-tertiary-bg-color: #000;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #00b98b;
  --site-secondary-color: #dcb314;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 5rem;
  --site-font-size-large: 7rem;
  --site-heading-weight: 600 !important;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Playfair Display", serif;
  --site-line-height-normal: 1.6;
}
`
export default TravelStyle
