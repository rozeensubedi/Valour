import { createGlobalStyle } from "styled-components"
import InputImagePortrait from "../../common/assets/images/placeholder-portrait.webp";

const CryptoGlobalStyle = createGlobalStyle`
  :root {
  --site-bg-color: #110925;
  --site-secondary-bg-color: #000;
  --site-tertiary-bg-color: #fff;
  --site-text-color: #fff;
  --site-heading-color: #fff !important;
  --site-alt-text-color: #212529;
  --site-link-color: #888e9e;
  --site-primary-color: #5FFBFF;
  --site-secondary-color: #469cc4;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 4.5rem;
  --site-font-size-large: 7rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Outfit", sans-serif;
  --site-line-height-normal: 1.6;
}
p{
  margin: 1rem 0;
  color: #888E9E;
}
.form-wrapper.form-user-access .section-one{
    background-image: url(${InputImagePortrait});
    background-size: cover;
    background-repeat: no-repeat;
    background-position: bottom center;
  } 
`

export default CryptoGlobalStyle
