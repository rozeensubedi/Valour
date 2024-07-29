import { createGlobalStyle } from "styled-components"

const TravelStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-seconadary-bg-color: #000;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #4e4feb;
  --site-secondary-color: #248ac5;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-medium: 2.5rem;
  --site-font-size-big: 5rem;
  --site-font-size-large: 7rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Poppins", sans-serif;
  --site-line-height-normal: 1.6;
}
  html{
  text-align: center;
  }
ul {
list-style-type: none;
}
a{
text-decoration: none; 
}
button, .button{
 border-radius: 0.4rem;
}
 ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}
button, .button{
 padding: 1.6rem 2rem;
 font-size: 1.6rem;
 font-weight: 500;
}

`
export default TravelStyle
