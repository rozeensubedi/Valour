import { createGlobalStyle } from "styled-components"

const CryptoGlobalStyle = createGlobalStyle`
  :root {
  --site-bg-color: #0b1822;
  --site-seconadary-bg-color: #000;
  --site-text-color: #fff;
  --site-alt-text-color: #212529;
  --site-link-color: #888e9e;
  --site-primary-color: #3068fe;
  --site-secondary-color: #a55dff;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
  --site-font-size-normal: 1.6rem;
  --site-font-size-small: 2rem;
  --site-font-size-xssmall: 2.5rem;
  --site-font-size-medium: 3rem;
  --site-font-size-big: 4.5rem;
  --site-font-size-large: 7rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Roboto", sans-serif;
  --site-font-family-heading: "Poppins", sans-serif;
  --site-line-height-normal: 1.6;
}
.site-title-xs-small{
  font-size: var(--site-font-size-xssmall);
}
ul {
list-style-type: none;
}
p{
  margin: 1rem 0;
  color: #888E9E;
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
.site-section{
  padding-top: 7rem !important;
  padding-bottom: 7rem !important;
}
.site-button {
  display: inline-block;
  border: 0;
  font-weight: 500;
  border-radius: 5rem;
  padding: 1.3rem 2rem;
  color: var(--site-text-color);
  outline: none;
  text-transform: uppercase;
  z-index: 2;
  transition: all 0.5s ease 0s;
  background-image: linear-gradient(to right, #2e64fe, #4184fc);
  margin-right: 1.5rem;
}
.site-button:hover {
  background-image: linear-gradient(to right, #933eff, #8f5eff);
  color: var(--site-text-color);
}
@media only screen and (min-width: 768px) {
  .site-header{
    width: 70rem;
    margin-left: auto;
    margin-right: auto;
  }
}
`

export default CryptoGlobalStyle
