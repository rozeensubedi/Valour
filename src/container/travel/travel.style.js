import { createGlobalStyle } from "styled-components"

const TravelStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-seconadary-bg-color: #000;
  --site-text-color: #212529;
  --site-alt-text-color: #fff;
  --site-link-color: #020617;
  --site-primary-color: #009b13;
  --site-secondary-color: #a2b05b;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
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
a{
text-decoration: none; 
}
h1, h2, h3, h4, h5, h6 {
  font-weight: 600 !important;
  margin: 0;
}
button, .button{
 border-radius: 0.4rem;
}
ul {
  list-style-type: none;
  margin: 0 !important;
  padding: 0;
}
.site-button {
  display: inline-block;
  font-size: var(--site-font-size-normal);
  text-transform: uppercase;
  font-weight: 500;
  letter-spacing: 0.1rem;
  background: var(--site-secondary-color);
  padding: 1.5rem 3rem;
  border-radius: 0.4rem;
  color: var(--site-alt-text-color);
}
.site-button:hover,
.site-button:focus, 
.site-button:active{
 color: var(--site-alt-text-color) !important;
}
p{
  font-size: 1.8rem;
  margin: 1.5rem 0 !important;
}
body{
background-color: #f8f4f1 !important;
}
`
export default TravelStyle
