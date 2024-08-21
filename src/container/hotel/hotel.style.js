import { createGlobalStyle } from "styled-components"

const HotelStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-seconadary-bg-color: #000;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #C19870;
  --site-secondary-color: #c0ad9a;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 6rem;
  --site-font-size-large: 9rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Jost", sans-serif;
  --site-font-family-heading: "Marcellus", serif;
  --site-line-height-normal: 1.6;
}
h1, h2, h3, h4, h5, h6 {
  font-weight: 400 !important;
}

li {
  list-style-type: none;
  margin: 0;
  padding: 0 ;
}
ul {
  margin: 0 !important;
  padding: 0 ;
}
`

export default HotelStyle
