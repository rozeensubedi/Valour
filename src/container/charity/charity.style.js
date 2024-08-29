import { createGlobalStyle } from "styled-components"

const CharityGlobalStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-secondary-bg-color: #000;
  --site-tertiary-bg-color: #f1f6f7;
  --site-text-color: #000;
  --site-alt-text-color: #fff;
  --site-link-color: #888e9e;
  --site-primary-color: #ffa415;
  --site-secondary-color: #ff5528;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 4.5rem;
  --site-font-size-large: 6rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Poppins", sans-serif;
  --site-line-height-normal: 1.6;
}

`

export default CharityGlobalStyle
