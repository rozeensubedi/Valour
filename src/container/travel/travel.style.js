import { createGlobalStyle } from "styled-components"

const TravelStyle = createGlobalStyle`
  :root {
  --site-bg-color: #f8f4f1;
  --site-secondary-bg-color: #fff;
  --site-tertiary-bg-color: #000;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #702fff;
  --site-secondary-color: #000248;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 2.5rem;
  --site-font-size-big: 4rem;
  --site-font-size-large: 7rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Playfair Display", serif;
  --site-line-height-normal: 1.6;
}
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  margin: 0;
}
`
export default TravelStyle
