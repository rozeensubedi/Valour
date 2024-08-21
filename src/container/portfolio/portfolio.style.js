import { createGlobalStyle } from "styled-components"

const PortfolioStyle = createGlobalStyle`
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
  --site-font-size-big: 4rem;
  --site-font-size-large: 6rem;
  --site-font-extra-large: 9rem;
  --swiper-navigation-size: 1rem !important;
  --site-font-family-general: "Jost", sans-serif;
  --site-font-family-heading: "Marcellus", serif;
  --site-line-height-normal: 1.6;
}
.site-title-extra-large{
  font-size: var(--site-font-extra-large);
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 400 !important;
}
.text-color{
  color: var(--site-primary-color)
}
.sub-title:before{
  display: none;
}
.sub-title{
  padding: 0 !important;
}
.border-button{
  text-transform: uppercase;
  border-bottom: 0.1rem solid;
  padding: 1rem 2rem;
  display: inline-block;
}
a{
text-decoration: none; 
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
@media only screen and (max-width: 991px) {
  .site-title-extra-large{
    font-size: 7rem;
  }
}
@media only screen and (min-width: 768px) {
  .header-wrapper{
    width: 66rem;
    margin: 0 auto;
  }
}
`

export default PortfolioStyle
