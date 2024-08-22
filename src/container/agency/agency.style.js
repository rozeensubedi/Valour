// src/globalStyles.js
import {createGlobalStyle} from "styled-components"

const GlobalStyle = createGlobalStyle`
    :root {
        --site-bg-color: #060606;
        --site-primary-bg-color: #f4f6f8;
        --site-seconadary-bg-color: #111111;
        --site-tertiary-bg-color: #4fa1e4;
        --site-text-color: #acacac;
        --site-alt-text-color: #fff;
        --site-link-color: #fff;
        --site-border-color: #161616;
        --site-primary-color: #5041DD;
        --site-secondary-color: #DD7F7E;
        
        --color-black: #000000;
        --color-blacker: rgba(15, 15, 17, 0);
        --color-blackest: #0f0f11;
        --color-darkest: rgba(0, 0, 0, 0.3);
        
        
        --swiper-site-color: var(--site-primary-color) !important;
        --swiper-navigation-sides-offset: 30px;
        --preloader-throbber-bg: var(--site-text-color);


        --color-primary: #059dff;
        --color-light-green: #36C6F0;
        --color-secondary: #FB5343;
        --color-tertiary: #6549D5;

        --site-heading-weight: 400;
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
