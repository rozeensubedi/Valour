import { createGlobalStyle } from "styled-components"

const CharityGlobalStyle = createGlobalStyle`
  :root {
  --site-bg-color: #fff;
  --site-seconadary-bg-color: #000;
  --site-tertiary-bg-color: #f1f6f7;
  --site-text-color: #000;
  --site-alt-text-color: #fff;
  --site-link-color: #888e9e;
  --site-primary-color: #ffa415;
  --site-secondary-color: #ff5528;
  --swiper-site-color: var(--site-primary-color) !important;
  --swiper-navigation-sides-offset: 30px;
  --preloader-throbber-bg: var(--site-text-color);
  --site-rgb-color: 0, 0, 0;
  --site-alt-rgb-color: 255, 255, 255;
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
.site-button {
  display: inline-block;
  border: 0;
  font-weight: 500;
  border-radius: 5rem;
  padding: 1.3rem 4rem;
  color:  var(--site-bg-color);
  outline: none;
  text-transform: uppercase;
  z-index: 2;
  transition: all 0.5s ease 0s;
  background: var(--site-primary-color);
  margin-right: 2rem;
  margin-bottom: 2rem;
}
.site-button:hover {
  background: var(--site-secondary-color);
  color: var(--site-bg-color);
}
.sub-title,
.sub-title:before {
  color: var(--site-secondary-color) !important;
}
.site-section{
  padding-top: 7rem !important;
  padding-bottom: 7rem !important;
  overflow: hidden;
}
@media only screen and (min-width: 768px) {
  .site-header{
    width: 70rem;
    margin-left: auto;
    margin-right: auto;
  }
}
`

export default CharityGlobalStyle
