// src/globalStyles.js
import { createGlobalStyle } from "styled-components"

const GlobalStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-seconadary-bg-color: #000;
  --site-tertiary-bg-color: #e3ebff;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #ff5d22;
  --site-secondary-color: #f2a82d;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 1.8rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 5rem;
  --site-font-size-large: 7rem;
  --swiper-navigation-size: 2rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Poppins", sans-serif;
  --site-line-height-normal: 1.6;
}
`

export default GlobalStyle
