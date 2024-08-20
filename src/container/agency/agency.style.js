// src/globalStyles.js
import {createGlobalStyle} from "styled-components"

const GlobalStyle = createGlobalStyle`
    :root {
        --site-bg-color: #fff;
        --site-primary-bg-color: #f4f6f8;
        --site-seconadary-bg-color: #1b1b1b;
        --site-tertiary-bg-color: #4fa1e4;
        --site-text-color: #212529;
        --site-alt-text-color: #fff;
        --site-link-color: #020617;
        --site-border-color: #d5d5ea;
        --site-primary-color: #5041DD;
        --site-secondary-color: #DD7F7E;
        --swiper-site-color: var(--site-primary-color) !important;
        --swiper-navigation-sides-offset: 30px;
        --preloader-throbber-bg: var(--site-text-color);
        --site-rgb-color: 0, 0, 0;
        --site-alt-rgb-color: 255, 255, 255;
        --site-font-size-normal: 1.8rem;
        --site-font-size-small: 2.4rem;
        --site-font-size-medium: 3.4rem;
        --site-font-size-big: 5.4rem;
        --site-font-size-large: 9.4rem;
        --swiper-navigation-size: 2rem !important;
        --site-font-family-general: "Roboto", sans-serif;
        --site-font-family-heading: "Poppins", sans-serif;
        --site-line-height-normal: 1.6;
    }

    @media (min-width: 992px) {
        .wrapper-fluid {
            padding-left: 7rem;
            padding-right: 7rem;
        }
    }
    
    .section-subtitle {
        font-weight: 700;
    }
`

export default GlobalStyle
